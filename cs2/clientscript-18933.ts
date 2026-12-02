//
function script18933(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, int7: number, int8: number, int9: number): number {
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 1;
    var int20 = struct_getparam(int3, 7513);
    var string0 = struct_getparam(int3, 7528);
    var string1 = struct_getparam(int3, 7527);
    var int21 = 0;
    var int22 = 0;
    var string2 = "";
    var int23 = struct_getparam(int3, 2555);
    var int24 = 0;
    if ((int3 == 41774)) {
        int24 = 19;
    } else if ((int3 == 41775)) {
        int24 = 20;
    } else if ((int3 == 41776)) {
        int24 = 21;
    };
    var int25 = ((int8 - 4) - 155);
    var int26 = 0;
    if ((int23 > 0)) {
        int26 = script17470(int23);
        if ((int26 > 0)) {
            string1 = enum_getvalue(0, 36, 15485, int26);
        } else {
            string1 = `Action Bar Preset ${inttostring(int23, 10)}`;
        };
        string0 = "Keybind:";
    };
    if ((int3 == 41660)) {
        [int21, int22] = script8825(20, 0);
        string2 = script8213(int21, int22, 0, 0);
        if ((STRING_LENGTH(string2) == 0)) {
            string2 = "Unbound";
        };
        string1 = `${string1} (${string2})`;
    };
    var int27 = script2973(int3);
    int27 = script2524(int3, int27);
    switch (int20) {
        case 3: {
            int10 = (int8 - 25);
            int16 = (int10 - 8);
            int15 = script20478(string0, int16, 2100, 0);
            int17 = script20478(string1, int16, 17514, 0);
            int14 = (int15 + MAX((int17 + 8), 25));
            int13 = 18;
            int12 = 18;
            int11 = ((int7 + (int14 / 2)) - 9);
            int18 = 1;
            break;
        }
        case 4:
        case 9: {
            int10 = ((int8 - 200) - 7);
            int16 = (int10 - 8);
            if ((int23 > 0)) {
                int10 = (4 + 52);
                int16 = (int8 - (2 * 4));
            };
            int15 = script20478(string0, int16, 2100, 0);
            int17 = script20478(string1, int16, 17514, 0);
            int14 = MAX((int15 + MAX((int17 + 8), 25)), 28);
            int13 = 200;
            if (((int23 > 0) && (script6431() == 0))) {
                int13 = MIN(int13, ((int25 - int10) - 58));
            };
            int12 = 24;
            int11 = ((int7 + (int14 / 2)) - 11);
            if ((int23 > 0)) {
                int11 = ((int7 + 4) + int17);
            };
            int18 = 0;
            break;
        }
        case 5: {
            int10 = 5;
            int16 = (int8 - 10);
            int15 = script20478(string0, int16, 2100, 0);
            int17 = script20478(string1, int16, 17514, 0);
            int14 = ((int15 + 24) + MAX((int17 + 8), 26));
            int13 = int16;
            int12 = 24;
            int11 = ((int7 + 25) + int15);
            int18 = 0;
            break;
        }
        case 1000:
        case 1001:
        case 1002:
        case 10: {
            int10 = ((int8 - 200) - 7);
            if ((int24 > 0)) {
                int10 = ((int8 - 155) - 7);
            };
            int16 = (int10 - 8);
            int15 = script20478(string0, int16, 2100, 0);
            int17 = script20478(string1, int16, 17514, 0);
            int14 = MAX((int15 + MAX((int17 + 8), 24)), 28);
            int13 = 200;
            int12 = 24;
            int11 = ((int7 + (int14 / 2)) - 12);
            int18 = 0;
            break;
        }
        case 6:
        case 7:
        case 8: {
            int10 = 5;
            int16 = (int8 - 10);
            int15 = script20478(string0, int16, 2100, 0);
            int17 = script20478(string1, int16, 17514, 0);
            int14 = ((int15 + MAX((int17 + 8), 22)) + 30);
            int13 = int16;
            int12 = 30;
            int11 = ((int7 + MAX((int17 + 8), 22)) + int15);
            int18 = 0;
            break;
        }
        case 11: {
            int10 = 5;
            int16 = (int8 - 10);
            int15 = script20478(struct_getparam(int3, 5390), int16, 2196, 0);
            int14 = (5 + int15);
            int13 = int16;
            int12 = int15;
            int11 = (int7 + 5);
            int18 = 0;
            break;
        }
        case 2: {
            int10 = 5;
            int16 = (int8 - 10);
            int15 = script20478(struct_getparam(int3, 7518), int16, 2100, 0);
            int14 = (5 + int15);
            int13 = int16;
            int12 = int15;
            int11 = (int7 + 5);
            int18 = 0;
            break;
        }
        default: {
            int18 = 0;
            break;
        }
    };
    if ((int23 > 0)) {
        int14 = MAX((int14 + 40), (((int17 + (2 * 4)) + 24) + 38));
    };
    if (((int20 != 11) && (int20 != 2))) {
        if ((int9 == 0)) {
            script2682(int0, int8, int14, 0, int7, 1, int6);
            script2995(int0, IF_GETNEXTSUBID(int0), 4, (int7 + 4), 0, 0, int16, int17, 0, 0, 17514, string1);
            if (((int23 > 0) && (script6431() == 0))) {
                script2995(int0, IF_GETNEXTSUBID(int0), (int25 - 58), ((int7 + 4) + int17), 0, 0, 55, 24, 0, 0, 2100, string0);
                stack(int23);
                stack(int25);
                stack(((int7 + 4) + int17));
                script21540();
            };
            if ((int23 > 0)) {
                script2995(int0, IF_GETNEXTSUBID(int0), 4, int11, 0, 0, 48, 24, 0, 0, 2100, "Name:");
            };
            if ((int24 > 0)) {
                stack(int24);
                stack(int10);
                stack(int11);
                script21540();
            };
            if ((int23 <= 0)) {
                script2995(int0, IF_GETNEXTSUBID(int0), 4, ((int7 + 4) + int17), 0, 0, int16, int15, 0, 0, 2100, string0);
            };
        } else {
            script6204(int0, int8, int14, 0, int7, 1, 28683);
            script2995(int0, IF_GETNEXTSUBID(int0), 4, (int7 + 4), 0, 0, int16, int17, 0, 0, 17514, string1);
            CC_SETCOLOUR(script10495(5));
            if ((int23 > 0)) {
                script2995(int0, IF_GETNEXTSUBID(int0), (int25 - 58), ((int7 + 4) + int17), 0, 0, 55, 24, 0, 0, 2100, string0);
            } else {
                script2995(int0, IF_GETNEXTSUBID(int0), 4, ((int7 + 4) + int17), 0, 0, int16, int15, 0, 0, 2100, string0);
            };
            CC_SETCOLOUR(script10495(5));
            if ((int23 > 0)) {
                script2995(int0, IF_GETNEXTSUBID(int0), 4, int11, 0, 0, 48, 24, 0, 0, 2100, "Name:");
                CC_SETCOLOUR(script10495(5));
            };
        };
        var int6 = (int6 + 1);
    };
    if ((int24 == 0)) {
        script2830(int0, int1, int2, int3, int10, int11, int13, int12, int4, int5, int27, int9);
    };
    if (((int18 == 1) && (CC_FINDBYCATEGORY(int1, int4, int5) == 1))) {
        CC_SETSIZE((int8 - (2 * 4)), int14, 0, 0);
        CC_SETPOSITION(4, int7, 0, 0);
    };
    if ((int23 > 0)) {
        stack(int23);
        stack(((int7 + int14) - 38));
        stack(int8);
        script21549();
    };
    return ((int7 + int14) + 10);
}