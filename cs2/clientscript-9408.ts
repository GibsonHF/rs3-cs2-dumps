//
function script9408(int0: number, int1: number, int2: number): number {
    var int3 = -1;
    var int4 = -1;
    var int5 = -1;
    switch (int0) {
        case 2: {
            return ACHIEVEMENT_SPRITE(int2);
        }
        case 1: {
            int4 = enum_getvalue(0, 3, 2252 as cs2enum, int1);
            if ((int4 != -1 as quest)) {
                return script2107(int4);
            };
            return -1;
        }
        case 3: {
            stack(0);
            stack(73);
            stack(12251);
            stack(int1);
            script21285();
            int3 = enum_getvalue();
            if ((int3 != -1)) {
                return script13286(int3);
            };
            return -1;
        }
        case 4: {
            int3 = script16319(int1);
            if ((int3 != -1)) {
                return struct_getparam(int3, 1271);
            };
            if ((script17176() != -2)) {
                return 14885;
            };
            return -1;
        }
        case 5: {
            return enum_getvalue(0, 23, 8548, int1);
        }
        case 6: {
            int3 = enum_getvalue(0, 73, 6452, int1);
            if ((int3 != -1)) {
                return struct_getparam(int3, 1271);
            };
            return -1;
        }
        case 7: {
            int5 = script16096();
            if ((int5 != -1)) {
                return int5;
            };
            return 13214;
        }
        case 8: {
            int5 = script16087();
            if ((int5 != -1)) {
                return int5;
            };
            return 23991;
        }
        case 9: {
            return 11944;
        }
        case 10: {
            return dbrow_getfield(script17905(int1), 1020160, 0);
        }
        case 11: {
            stack(int1);
            script21677();
            return;
        }
        case 12: {
            stack(int1);
            script21678();
            return;
        }
        case 13: {
            break;
        }
        default: {
            return -1;
        }
    };
    stack(int1);
    script21679();
    return;
}