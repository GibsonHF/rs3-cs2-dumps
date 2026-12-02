//
function script17430(int0: number): number {
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = -1;
    var int6 = 0;
    var int7 = DB_GETFIELDCOUNT(int0, 1601568);
    var int8 = -1;
    while ((int6 < int7)) {
        int8 = dbrow_getfield(int0, 1601568, int6);
        [int1, int2, int3, int4] = script17429(int8);
        if ((int3 != int4)) {
            return int6;
        };
        if ((int1 != int2)) {
            int5 = int6;
        };
        int6 = (int6 + 1);
    };
    if ((int5 == -1)) {
        int5 = (int7 - 1);
    };
    return int5;
}