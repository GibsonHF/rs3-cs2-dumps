//
function script13953(): number {
    var int1 = 0;
    var int2 = 1;
    var int3 = ENUM_GETOUTPUTCOUNT(681 as cs2enum);
    var int4 = -1 as stat;
    if ((int0 <= 0)) {
        return 0;
    };
    while ((int2 <= int3)) {
        int4 = enum_getvalue(0, 17, 681 as cs2enum, int2);
        if (((int4 != -1 as stat) && (STAT_BASE_ACTUAL(int4) >= int0))) {
            int1 = (int1 + 1);
        };
        int2 = (int2 + 1);
    };
    return int1;
}