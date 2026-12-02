//
function script3563(int0: number, int1: number, int2: number): number {
    var int3 = -1;
    var int4 = -1;
    switch (int0) {
        case 2: {
            return script3561(ACHIEVEMENT_REQSTATE(int2));
        }
        case 1: {
            int4 = enum_getvalue(0, 3, 2252 as cs2enum, int1);
            if ((int4 != -1 as quest)) {
                if ((script2193(int4) == 2)) {
                    return script3561(-2);
                };
                if ((script2125(int4) == 0)) {
                    return script3561(-1);
                };
                return -1;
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
                return script3561(script13280(int3));
            };
            return -1;
        }
        case 4: {
            int3 = script16319(int1);
            if ((((int3 != -1) && (script16442(int1) >= struct_getparam(int3, 2235))) && (script18262(script16500(int1)) == 1))) {
                return script3561(-2);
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
            if (((varplayer_185 > 0) && (varplayer_183 == 0))) {
                return script3561(-2);
            };
            return -1;
        }
        case 8: {
            if (((varbitplayer_22901 > 0) && (varbitplayer_22902 == 0))) {
                return script3561(-2);
            };
            return -1;
        }
        case 11: {
            stack(int1);
            script21680();
            script21666();
            return;
        }
        case 12: {
            stack(int1);
            script21682();
            script21666();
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
    script21684();
    return;
}