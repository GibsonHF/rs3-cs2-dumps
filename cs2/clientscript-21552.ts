//
function script21552(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = -1 as obj;
    var int5 = -1;
    var int6 = -1 as struct;
    var int7 = -1 as graphic;
    var string0 = "";
    var int8 = ((3200 + ((int0 - 1) * 14)) + int1);
    [int2, int3, int4] = script11797(int0, int1);
    if ((int2 == 14)) {
        int4 = INV_GETOBJ(94 as inv, int3);
    };
    if ((CC_FIND(comp(365, 20), int8) == 1)) {  // settings:set_value
        CC_SETOBJECT(-1 as obj, -1);
        CC_SETGRAPHIC(-1 as graphic);
        if ((int4 != -1 as obj)) {
            CC_SETOBJECT(int4, -1);
            CC_SETOPBASE(OC_NAME(int4));
            return;
        };
    } else {
        return;
    };
    switch (int2) {
        case 1: {
            int5 = 10147;
            break;
        }
        case 5: {
            int5 = 6738;
            break;
        }
        case 6: {
            int5 = 6740;
            break;
        }
        case 17: {
            int5 = 16973;
            break;
        }
        case 3: {
            int5 = 6736;
            break;
        }
        case 4: {
            int5 = 6737;
            break;
        }
        case 7: {
            int5 = 6739;
            break;
        }
        case 11: {
            int5 = 13200;
            break;
        }
        case 13: {
            int6 = enum_getvalue(0, 73, 5178 as cs2enum, int3);
            int7 = struct_getparam(int6, 2802);
            break;
        }
        case 9: {
            int6 = enum_getvalue(0, 73, 3874 as cs2enum, int3);
            int7 = struct_getparam(int6, 1420);
            string0 = struct_getparam(int6, 1419);
            break;
        }
        case 18: {
            int7 = script18781(int3);
            string0 = script18782(int3);
            break;
        }
        case 8: {
            if ((varplayer_463 == 0)) {
                int7 = 18819;
            } else {
                int7 = 18818;
            };
            break;
        }
        case 14: {
            int7 = script8478(94, int3, 0);
            string0 = enum_getvalue(0, 36, 974, int3);
            break;
        }
        case 12: {
            int6 = 14723;
            int7 = struct_getparam(int6, 2802);
            break;
        }
        case 16: {
            int6 = 24325 as struct;
            if ((varplayer_462 == 1)) {
                int7 = 18854;
            } else {
                int7 = 20254;
            };
            break;
        }
    };
    if ((int5 != -1)) {
        int6 = enum_getvalue(0, 73, int5, int3);
    };
    if ((int6 != -1 as struct)) {
        int6 = script8247(int6);
        if ((int7 == -1 as graphic)) {
            if ((script17453(int6) == 1)) {
                int7 = script17689(int6, 1);
            } else {
                int7 = script11778(int6, 1);
            };
        };
        if ((STRING_LENGTH(string0) == 0)) {
            string0 = struct_getparam(int6, 2794);
        };
    };
    if ((CC_FIND(comp(365, 20), int8) == 1)) {  // settings:set_value
        CC_SETGRAPHIC(int7);
        CC_SETOPBASE(string0);
    };
    return;
}