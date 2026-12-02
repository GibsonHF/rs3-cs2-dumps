//
function script1924(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, int7: number, int8: number, int9: number, int10: number): void {
    if (((int2 <= 0) && (int1 != 2))) {
        stack(0);
        stack(0);
        return;
    };
    var int6 = 2650;
    var int7 = (96 * 100);
    var int8 = (int4 - 4);
    var int9 = int3;
    var int10 = 0;
    var int11 = 0;
    var int12 = item_getparam(int0, 5716);
    var int13 = 0;
    var int14 = 0;
    if ((int5 == 1)) {
        int6 = 3975;
        int7 = (144 * 100);
        if ((((int1 == 2) && (item_getparam(int0, 5665) != 1)) && (item_getparam(int0, 686) != 14940 as struct))) {
            int7 = (48 * 100);
        };
    };
    int7 = (int7 + (int8 * int6));
    int10 = (((int2 * 100) + (int7 / 2)) / int7);
    int11 = SCALE(int7, 100, int10);
    if ((int12 > 0)) {
        int9 = int12;
    } else if ((((int10 > 0) && (int2 >= int11)) && (int2 <= (int11 + 1)))) {
        int9 = int10;
    };
    if ((int1 == 2)) {
        if ((int9 <= 0)) {
            stack(0);
            stack(0);
            return;
        };
        int14 = enum_getvalue(0, 0, 7443 as cs2enum, int9);
        if ((int5 == 1)) {
            int14 = SCALE(int14, 100, 150);
        };
        stack(int14);
        stack(int9);
        return;
    };
    int13 = SCALE((int8 * (int6 * int9)), 100, 1);
    int14 = MAX(0, (int2 - int13));
    if ((int5 == 1)) {
        int14 = SCALE(int14, 15, 10);
        int14 = (int14 / 10);
        int14 = (SCALE(int14, 100, 150) * 10);
    };
    stack(int14);
    stack(int9);
    return;
}