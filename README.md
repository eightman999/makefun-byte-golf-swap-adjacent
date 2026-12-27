# makefun-byte-golf-swap-adjacent

An entry for [make.fun's u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2).

`main.ts` reads the single file in `/input` (MAKEFUN_INPUT_DIR), splits it into lines at LF characters, swaps every adjacent pair of characters on each line counting pairs from the start of the line, and writes the result to the matching `.out` file in `/output` (MAKEFUN_OUTPUT_DIR). Characters are Unicode code points, so a character past U+FFFF stays whole.
