#ifndef PRESET_BANK_H
#define PRESET_BANK_H

#include <stddef.h>
#include <stdint.h>

class PresetBank {
  public:
    static const size_t EncodedBlockSize = 1000;
    static const size_t DecodedBlockSize = 875;
    static const size_t TransferHeaderSize = 7;

    static size_t encodeBlock(const uint8_t* document, size_t size, size_t block,
                              uint8_t* destination) {
      const size_t rawSize = size + TransferHeaderSize;
      const size_t start = block * DecodedBlockSize;
      size_t length = 0;
      uint32_t sum = 0;
      for (size_t group = start; group < rawSize && group < start + DecodedBlockSize; group += 7) {
        uint8_t highBits = 0;
        for (size_t bit = 0; bit < 7; ++bit) {
          const size_t offset = group + bit;
          uint8_t value = 0;
          if (offset < 4) {
            value = size >> (offset * 8);
          } else if (offset >= TransferHeaderSize && offset < rawSize) {
            value = document[offset - TransferHeaderSize];
          }
          highBits |= (value >> 7) << bit;
          destination[length++] = value & 0x7F;
          sum += value & 0x7F;
        }
        destination[length++] = highBits;
        sum += highBits;
      }
      destination[length] = ~(sum + length) & 0x7F;
      return length + 1;
    }

    static bool decodeBlock(const uint8_t* source, size_t size, uint8_t checksum,
                            uint8_t* destination) {
      if (size == 0 || size > EncodedBlockSize || size % 8 != 0) {
        return false;
      }

      uint32_t sum = size;
      for (size_t offset = 0; offset < size; ++offset) {
        if (source[offset] >= 128) {
          return false;
        }
        sum += source[offset];
      }
      if ((~sum & 0x7F) != checksum) {
        return false;
      }

      for (size_t offset = 0; offset < size; offset += 8) {
        const uint8_t highBits = source[offset + 7];
        for (size_t position = 0; position < 7; ++position) {
          const uint8_t value = source[offset + position];
          *destination++ = value | (((highBits >> position) & 1) << 7);
        }
      }
      return true;
    }

    static size_t documentSize(const uint8_t* transfer, size_t available, const char* signature) {
      const size_t headerSize = 16;
      if (available < TransferHeaderSize + headerSize) {
        return 0;
      }

      const uint8_t* bank = transfer + TransferHeaderSize;
      for (size_t byte = 0; byte < 4; ++byte) {
        if (bank[byte] != signature[byte]) {
          return 0;
        }
      }
      const uint32_t transferSize = readUint32(transfer);
      if (transferSize < headerSize || transferSize > available - TransferHeaderSize) {
        return 0;
      }
      return readUint32(bank + 8) == transferSize - headerSize ? transferSize : 0;
    }

  private:
    static uint32_t readUint32(const uint8_t* source) {
      return uint32_t(source[0]) | (uint32_t(source[1]) << 8) |
             (uint32_t(source[2]) << 16) | (uint32_t(source[3]) << 24);
    }
};

#endif
