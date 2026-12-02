//
function script1922(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, int7: number): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = item_getparam(int0, 5716);
    var int7 = MAX(4, item_getparam(int0, 14));
    var int8 = 0;
    if (((OC_WEARPOS(int0) > 0) && (OC_WEARPOS2(int0) > 0))) {
        int8 = 1;
    };
    switch (int1) {
        case 3: {
            int2 = item_getparam(int0, 965);
            int4 = item_getparam(int0, 3);
            break;
        }
        case 10: {
            int2 = item_getparam(int0, 965);
            break;
        }
        case 2: {
            int2 = item_getparam(int0, 643);
            int4 = item_getparam(int0, 4);
            if ((item_getparam(int0, 2832) == 1)) {
                int8 = 0;
            };
            break;
        }
        case 4: {
            int2 = item_getparam(int0, 643);
            if (((int2 > 0) && (enum_hasoutput(0, 7443 as cs2enum, int2) == 1))) {
                int5 = MAX(5, enum_getreverseindex(0, 0, 7443 as cs2enum, int2, 0));
            };
            if (((OC_CATEGORY(int0) == 62 as category) || (OC_CATEGORY(int0) == 63 as category))) {
                int2 = SCALE(int2, 100, 150);
            };
            break;
        }
        case 1: {
            int2 = item_getparam(int0, 641);
            int4 = item_getparam(int0, 3267);
            break;
        }
        case 11: {
            int2 = item_getparam(int0, 8881);
            int4 = item_getparam(int0, 8879);
            break;
        }
        default: {
            stack(0);
            stack(0);
            return;
        }
    };
    if ((script7239(int1) == 1)) {
        if ((int4 > 0)) {
            int5 = enum_getvalue(0, 0, 7338 as cs2enum, int4);
        };
        if ((int6 > 0)) {
            int5 = int6;
        };
        if ((int1 == 3)) {
            if ((int5 <= 0)) {
                stack(0);
                stack(0);
                return;
            };
            int2 = (int2 + enum_getvalue(0, 0, 7443 as cs2enum, int5));
            if ((int8 == 1)) {
                int2 = SCALE(int2, 100, 150);
            };
        } else {
            script1924(int0, int1, int2, int5, int7, int8);
            [int2, int5] = [];
        };
        if ((int5 > 0)) {
            stack(int0);
            int3 = script13378(int5);
            if (((OC_WEARPOS(int0) == 5) && (item_getparam(int0, 5416) == 1))) {
                if (((int1 == 3) || (int1 == 2))) {
                    int2 = (int2 - enum_getvalue(0, 0, 7443, int5));
                    int5 = (int5 / 2);
                    int2 = (int2 + enum_getvalue(0, 0, 7443, int5));
                };
            };
            if ((int3 != 0)) {
                int5 = ((enum_getvalue(0, 0, 7443 as cs2enum, int5) + int3) / 96);
                if ((int8 == 1)) {
                    int3 = SCALE(int3, 100, 150);
                };
                int2 = (int2 + int3);
            };
        };
    };
    if ((OC_WEARPOS(int0) == 5)) {
        int2 = (int2 / 2);
    };
    stack(int2);
    stack(int5);
    return;
}