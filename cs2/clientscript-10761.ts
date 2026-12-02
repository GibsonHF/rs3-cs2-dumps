//
function script10761(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number): number {
    var string0 = GET_COL_TAG(script10495(0));
    var string1 = GET_COL_TAG(script10495(0));
    var string2 = GET_COL_TAG(script10495(3));
    var string3 = GET_COL_TAG(16777215);
    var string4 = string2;
    var string5 = string1;
    var string6 = GET_COL_TAG(script10495(6));
    var int8 = struct_getparam(int3, 4202);
    var int9 = 16777215;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = -1;
    var int16 = -1;
    var int17 = -1;
    var int18 = -1;
    var int19 = -1;
    var int20 = -1;
    var int21 = OC_WEARPOS(int0);
    var int22 = item_getparam(int0, 4414);
    var int23 = script15769(int22);
    var int24 = -1;
    var int25 = -1;
    var int26 = 0;
    var int27 = 0;
    var int28 = 10;
    var int29 = 34;
    var int30 = 35;
    var int31 = -1;
    var int32 = 0;
    var string7 = "";
    if (((int22 != -1 as struct) || (int0 != -1 as obj))) {
        var int0 = script13427(int0, 818);
        if ((int5 != 86638598)) {
            var int7 = script7235("Cosmetic Appearance", string0, int3, int4, int5, int7);
        };
        if ((int22 == -1 as struct)) {
            if ((int1 == 818)) {
                if ((TESTBIT(varplayer_6870, OC_WEARPOS(int0)) == 1)) {
                    int11 = 1;
                    int7 = script7235(OC_NAME(int0), string1, int2, int4, int5, int7);
                    if ((INV_TOTAL(675 as inv, int0) > 0)) {
                        int13 = 1;
                        int7 = script7235("You have this item keepsaked.", string5, int3, int4, int5, int7);
                    } else {
                        int7 = script7235("You don't have this item keepsaked.", string6, int3, int4, int5, int7);
                    };
                } else {
                    int7 = script7235(OC_NAME(int0), string1, int2, int4, int5, int7);
                    if ((int0 == 39752)) {
                        int7 = script7235("This slot won't be affected.", string5, int3, int4, int5, int7);
                        return int7;
                    };
                };
            } else {
                int7 = script7235(OC_NAME(int0), string1, int2, int4, int5, int7);
                if ((int0 == 39752)) {
                    int7 = script7235("This slot won't be affected.", string5, int3, int4, int5, int7);
                    return int7;
                };
            };
        } else {
            int11 = 1;
            int7 = script7235(struct_getparam(int22, 2533), string1, int2, int4, int5, int7);
            int24 = struct_getparam(int22, 4419);
            if ((int24 != -1)) {
                int7 = script7235(`part of '${struct_getparam(int24, 2533)}'`, string2, int3, int4, int5, int7);
            } else {
                int24 = int22;
            };
            if (((script6488(int22) == 1) && (script12779(int22, int0, script13103(int1, int21)) == 1))) {
                int13 = 1;
                if (((int1 == 743) || (int1 == 818))) {
                    int7 = script7235("You already own this override.", string5, int3, int4, int5, int7);
                };
            };
        };
        if (((int13 == 0) && (int24 != -1))) {
            if (((int7 > 0) && (CC_FIND(int5, (int7 - 1)) == 1))) {
                int10 = (CC_GETY() + CC_GETHEIGHT());
            };
            if ((int1 == 743)) {
                [int19, int20] = script10780(int21);
            } else if ((int1 == 818)) {
                [int19, int20] = script13110(int21);
            };
            if (((int1 == 818) || (int1 == 819))) {
                if ((int13 == 0)) {
                    string7 = script13099(int22);
                    if ((STRING_LENGTH(string7) > 0)) {
                        int7 = script7235(string7, string6, int3, int4, int5, int7);
                    } else {
                        int7 = script7235("You do not own this override.", string6, int3, int4, int5, int7);
                    };
                };
            };
        };
        if (((int1 == 818) && (int11 == 1))) {
            if ((int21 == 3)) {
                int17 = item_getparam(int0, 686);
                if ((script7602(int17) != int0)) {
                    int12 = 1;
                };
                int18 = enum_getvalue(73, 0, 7365, int17);
                int15 = INV_GETOBJ(94 as inv, int21);
                if ((int15 != -1)) {
                    int16 = item_getparam(int15, 686);
                };
            } else if ((int21 == 5)) {
                int17 = item_getparam(int0, 686);
                if ((script7603(int17) != int0)) {
                    int12 = 1;
                };
                int18 = enum_getvalue(73, 0, 7366, int17);
                int15 = INV_GETOBJ(94 as inv, int21);
                if ((int15 != -1)) {
                    int16 = item_getparam(int15, 686);
                };
            } else if ((int0 != INV_GETOBJ(817 as inv, int21))) {
                int12 = 1;
            };
            if ((int18 != -1)) {
                int32 = enum_getreversecount(0, 7365 as cs2enum, int18);
                int31 = -1;
                int31 = (int31 + 1);
                while ((int31 < int32)) {
                    int17 = enum_getreverseindex(0, 73, 7365 as cs2enum, int18, int31);
                    if ((int17 == int16)) {
                        int14 = 1;
                    };
                };
                int32 = enum_getreversecount(0, 7366 as cs2enum, int18);
                int31 = -1;
                int31 = (int31 + 1);
                while ((int31 < int32)) {
                    int17 = enum_getreverseindex(0, 73, 7366 as cs2enum, int18, int31);
                    if ((int17 == int16)) {
                        int14 = 1;
                    };
                };
                if ((int14 == 0)) {
                    if ((int6 == 1)) {
                        int7 = script7235(" ", string5, int3, int4, int5, int7);
                    };
                    int7 = script7235("This customisation requires a different weapon type equipped.", string5, int3, int4, int5, int7);
                };
            };
        };
    };
    return int7;
}