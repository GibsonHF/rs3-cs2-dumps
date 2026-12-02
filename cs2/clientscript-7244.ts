//
function script7244(int0: number): number {
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = -1 as stat;
    if ((item_getparam(int0, 2827) == 1)) {
        int1 = item_getparam(int0, 3);
        int5 = 6 as stat;
    } else if ((item_getparam(int0, 2825) == 1)) {
        int1 = item_getparam(int0, 3267);
        int5 = 0 as stat;
    } else if ((item_getparam(int0, 2826) == 1)) {
        int1 = item_getparam(int0, 4);
        int5 = 4 as stat;
    } else if ((item_getparam(int0, 8898) == 1)) {
        int1 = item_getparam(int0, 8879);
        int5 = 28 as stat;
    };
    if ((int5 != -1 as stat)) {
        int3 = enum_getvalue(0, 0, 7338 as cs2enum, int1);
        if ((int1 > 0)) {
            stack(int0);
            int2 = script13379(int3);
        };
        int1 = (MAX(0, enum_getvalue(0, 0, 7339 as cs2enum, int3)) + int2);
        int4 = MAX(0, MIN(10, SCALE((STAT(int5) - int3), 100, 50)));
        int4 = enum_getvalue(0, 0, 7339 as cs2enum, (int4 + int3));
        int4 = MAX(0, (int4 - enum_getvalue(0, 0, 7339 as cs2enum, MIN(85, int3))));
    };
    return int1;
}