//
function script7231(int0: number, int1: number, int2: number): number {
    var int2 = script473(int0);
    var int3 = 0;
    var int4 = DB_GETFIELDCOUNT(int2, 1601568);
    while ((int3 < int4)) {
        if ((dbrow_getfield(int2, 1601568, int3) == int1)) {
            return int3;
        };
        int3 = (int3 + 1);
    };
    return 0;
}