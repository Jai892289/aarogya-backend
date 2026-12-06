import { randomBytes } from "node:crypto";

export const shopCodeGenerate = () => {
  const randomCode = randomBytes(4) //Generates 4 random bytes. Each byte becomes 2 hexadecimal characters. Total: 8 characters (32 bits of randomness).
    .toString("hex") //random bytes into a hexadecimal string                  
    .toUpperCase();

  return `SHOP-${randomCode}`;
};