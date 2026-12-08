//
function script5828(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, string0: string): number {
    var int7 = 16777215;
    var string1 = "";
    var string2 = "";
    var string3 = "";
    var string4 = "";
    var string5 = "";
    var string6 = "";
    if ((int1 == 28977)) {
        int7 = script10495(3);
        string3 = GET_COL_TAG(int7);
        string1 = GET_COL_TAG(0);
        string2 = GET_COL_TAG(script10495(0));
        string4 = GET_COL_TAG(16777215);
        string5 = string3;
        string6 = string2;
    } else {
        int7 = 14931919;
        string3 = GET_COL_TAG(int7);
        string1 = string3;
        string2 = string3;
        string4 = string3;
        string5 = "<col=969696>";
        string6 = string3;
    };
    var string7 = string2;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var string8 = "";
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    var int21 = 0;
    var int22 = 0;
    var int23 = 0;
    var int24 = 0;
    var int25 = 0;
    var int26 = 0;
    var int27 = 0;
    var int28 = 0;
    var int29 = 0;
    var int30 = 0;
    var int31 = 0;
    var int32 = 0;
    var int33 = 0;
    var int34 = 0;
    var int35 = 0;
    var int36 = 0;
    var int37 = 0;
    var int38 = -1;
    var int39 = -1 as struct;
    var int40 = 0;
    var string9 = "0";
    var int41 = -1;
    var string10 = "";
    var string11 = "";
    var string12 = "";
    var string13 = "";
    var int42 = -1;
    var int43 = 0;
    var int44 = 0;
    if ((item_getparam(int0, 3793) == 1)) {
        string12 = "When repaired: ";
    };
    int35 = item_getparam(int0, 963);
    CC_DELETEALL(int4);
    var int45 = 0;
    var int46 = -1;
    var int47 = 0;
    var int48 = 0;
    if ((((int0 != -1 as obj) && (int1 != -1)) && (STRING_LENGTH(string0) > 0))) {
        int45 = script7235(string0, string7, int1, int3, int4, int45);
        if (((int3 == 96797604) && (int4 == comp(1477, 935)))) {
            int45 = script20487(int3, int4, int45);
            int46 = int45;
        };
    };
    if ((OC_WEARPOS(int0) != -1)) {
        int46 = int45;
    };
    if ((OC_WEARPOS(int0) != -1)) {
        varclient_2239 = INV_GETOBJ(94 as inv, OC_WEARPOS(int0));
        int8 = script7241(int0);
        int9 = script17172(int0, int8);
        int19 = script7245(int0, int8);
        if ((item_getparam(int0, 2853) > 0)) {
            int10 = item_getparam(int0, 2853);
        } else if ((item_getparam(int0, 686) != -1 as struct)) {
            int10 = struct_getparam(item_getparam(int0, 686), 2853);
        };
        script1922(int0, int8);
        [int11, int12] = [];
        int13 = script7244(int0);
        int15 = item_getparam(int0, 2870);
        int16 = script17467(int0);
        int18 = item_getparam(int0, 2946);
        int17 = script19653(int0);
        int36 = item_getparam(int0, 13);
        if ((int11 == 0)) {
            int20 = script10005(int0, 1);
            int21 = script10005(int0, 2);
            int22 = script10005(int0, 3);
            int23 = script10005(int0, 7);
        };
        int24 = script7241(varclient_2239);
        if ((item_getparam(varclient_2239, 2853) > 0)) {
            int25 = item_getparam(varclient_2239, 2853);
        } else if ((item_getparam(varclient_2239, 686) != -1)) {
            int25 = struct_getparam(item_getparam(varclient_2239, 686), 2853);
        };
        int26 = script13825(varclient_2239, int24);
        int27 = item_getparam(varclient_2239, 2870);
        int28 = script17467(varclient_2239);
        int30 = item_getparam(varclient_2239, 2946);
        int29 = script19653(varclient_2239);
        int37 = item_getparam(varclient_2239, 13);
        if ((int26 == 0)) {
            int31 = script10005(varclient_2239, 1);
            int32 = script10005(varclient_2239, 2);
            int33 = script10005(varclient_2239, 3);
            int34 = script10005(varclient_2239, 7);
        };
        if ((int8 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else {
                string7 = string4;
            };
            if ((int9 != 0)) {
                int45 = script7235(`Type: ${string7}${enum_getvalue(0, 36, 6742, int8)} (${enum_getvalue(0, 36, 16975, int9)})</col>`, string3, int2, int3, int4, int45);
            } else {
                int45 = script7237("Type", int8, 6742, int7, string7, int2, int3, int4, int45);
            };
        };
        if ((int10 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int10 != int25)) {
                string7 = "<col=00ffff>";
            } else {
                string7 = string4;
            };
            if ((int8 == 2)) {
                if ((item_getparam(varclient_2239, 21) != 106)) {
                    int45 = script7237("Ammo", int10, 6744, int7, string7, int2, int3, int4, int45);
                };
            } else if ((int8 == 1)) {
                int45 = script7237("Style", int10, 6744, int7, string7, int2, int3, int4, int45);
            };
        };
        if ((item_getparam(int0, 2832) == 1)) {
            int45 = script7235("Shield", string3, int2, int3, int4, int45);
        };
        if ((item_getparam(int0, 5416) == 1)) {
            int45 = script7235("Acts as a shield", string3, int2, int3, int4, int45);
        };
        if ((item_getparam(int0, 8899) == 1)) {
            int45 = script7235("Underworld Conduit", string3, int2, int3, int4, int45);
        } else if ((item_getparam(int0, 8571) == 1)) {
            int45 = script7235("Underworld Connection", string3, int2, int3, int4, int45);
        };
        if ((int11 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int11 > int26)) {
                string7 = "<col=00ff00>";
            } else if ((int11 < int26)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            if ((int8 == 4)) {
                if ((int12 > 0)) {
                    string8 = ` (Tier ${inttostring(int12, 10)})`;
                } else if (((script7239(int8) == 1) && (int12 > 0))) {
                    string8 = ` (Tier ${inttostring(int12, 10)})`;
                };
            } else if (((script7239(int8) == 1) && (int12 > 0))) {
                string8 = ` (Tier ${inttostring(int12, 10)})`;
            };
            int45 = script7235(`${string3}Damage:</col> ${string7}${script7653(int11, 1, 0, 0, 1)}${string8}</col>`, string7, int2, int3, int4, int45);
        } else if ((((int26 > 0) && (OC_WEARPOS(varclient_2239) != 5)) && (OC_WEARPOS(varclient_2239) != 3))) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int11 > int26)) {
                string7 = "<col=00ff00>";
            } else if ((int11 < int26)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            if ((int8 == 4)) {
                if ((int12 > 0)) {
                    string8 = ` (Tier ${inttostring(int12, 10)})`;
                } else if (((script7239(int8) == 1) && (int12 > 0))) {
                    string8 = ` (Tier ${inttostring(int12, 10)})`;
                };
            } else if (((script7239(int8) == 1) && (int12 > 0))) {
                string8 = ` (Tier ${inttostring(int12, 10)})`;
            };
            int45 = script7235(`${string3}Damage:</col> ${string7}${script7653(int11, 1, 0, 0, 1)}${string8}</col>`, string7, int2, int3, int4, int45);
        };
        if (((int8 == 4) && (int11 > 0))) {
            if ((int12 > 0)) {
                int45 = script7235(`Scales with weapon level, up to Tier ${inttostring(int12, 10)}.`, string3, int2, int3, int4, int45);
            } else {
                int45 = script7235("Damage is capped by weapon level.", string3, int2, int3, int4, int45);
            };
        };
        if (((OC_WEARPOS(int0) != 5) && (int13 > 0))) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int13 > script7244(varclient_2239))) {
                string7 = "<col=00ff00>";
            } else if ((int13 < script7244(varclient_2239))) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            if ((enum_hasoutput(0, 7339 as cs2enum, int13) == 1)) {
                int45 = script7235(`Accuracy: ${string7}${TOSTRING_LOCALISED(int13, 1)} (Tier ${inttostring(enum_getvalue(0, 0, 7338, int13), 10)})</col> `, string3, int2, int3, int4, int45);
            } else {
                int45 = script7236("Accuracy", int13, int7, string7, int2, int3, int4, int45);
            };
        };
        if ((int15 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int15 > int27)) {
                string7 = "<col=00ff00>";
            } else if ((int15 < int27)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int42 = enum_getvalue(0, 26, 8289, OC_WEARPOS(int0));
            if ((int42 != -1)) {
                if ((enum_hasoutput(0, int42, int15) == 1)) {
                    int45 = script7235(`Armour: ${string7}${TOSTRING_LOCALISED(MAX(1, (int15 / 10)), 1)} (Tier ${inttostring(enum_getreverseindex(0, 0, int42, int15, 0), 10)})</col>`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7236("Armour", MAX(1, (int15 / 10)), int7, string7, int2, int3, int4, int45);
                };
            } else {
                int45 = script7236("Armour", MAX(1, (int15 / 10)), int7, string7, int2, int3, int4, int45);
            };
        };
        if ((script7239(int8) == 1)) {
            int36 = MAX(int36, 1);
            int37 = MAX(int37, 1);
            if ((int36 > int37)) {
                string7 = "<col=00ff00>";
            } else if ((int36 < int37)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7235(`Distance: ${string7}${inttostring(int36, 10)} ${script4583(int36, "Tile", "Tiles")}</col>`, string3, int2, int3, int4, int45);
        };
        if ((int17 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int17 > int29)) {
                string7 = "<col=00ff00>";
            } else if ((int17 < int29)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            if ((varbitplayer_27168 == 1)) {
                int17 = (int17 / 10);
            };
            int45 = script7236("Life Points Bonus", int17, int7, string7, int2, int3, int4, int45);
        };
        if ((int18 != 0)) {
            if ((varclient_2239 == -1)) {
                if ((int18 > 0)) {
                    string7 = "<col=00ff00>";
                } else {
                    string7 = "<col=ff0000>";
                };
            } else if ((int18 > int30)) {
                string7 = "<col=00ff00>";
            } else if ((int18 < int30)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7236("Prayer Bonus", int18, int7, string7, int2, int3, int4, int45);
        };
        if ((int14 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int14 > 0)) {
                string7 = "<col=00ff00>";
            } else if ((int14 < 0)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7236("Skill Bonus", int14, int7, string7, int2, int3, int4, int45);
        };
        if ((int16 != 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int16 > int28)) {
                string7 = "<col=00ff00>";
            } else if ((int16 < int28)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7235(`Damage Reduction: ${string7}${script7653(int16, 1, 1, 1, 1)}%</col>`, string3, int2, int3, int4, int45);
        };
        if ((int20 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int20 > int31)) {
                string7 = "<col=00ff00>";
            } else if ((int20 < int31)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7235(`Melee Damage Bonus: ${string7}${script7653(int20, 1, 1, 0, 1)}</col>`, string3, int2, int3, int4, int45);
        };
        if ((int21 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int21 > int32)) {
                string7 = "<col=00ff00>";
            } else if ((int21 < int32)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7235(`Ranged Damage Bonus: ${string7}${script7653(int21, 1, 1, 0, 1)}</col>`, string3, int2, int3, int4, int45);
        };
        if ((int22 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int22 > int33)) {
                string7 = "<col=00ff00>";
            } else if ((int22 < int33)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7235(`Magic Damage Bonus: ${string7}${script7653(int22, 1, 1, 0, 1)}</col>`, string3, int2, int3, int4, int45);
        };
        if ((int23 > 0)) {
            if ((varclient_2239 == -1)) {
                string7 = "<col=00ff00>";
            } else if ((int8 != int24)) {
                string7 = "<col=00ffff>";
            } else if ((int23 > int34)) {
                string7 = "<col=00ff00>";
            } else if ((int23 < int34)) {
                string7 = "<col=ff0000>";
            } else {
                string7 = string4;
            };
            int45 = script7235(`Necromancy Damage Bonus: ${string7}${script7653(int23, 1, 1, 0, 1)}</col>`, string3, int2, int3, int4, int45);
        };
        if (((OC_WEARPOS(int0) != 5) && (OC_WEARPOS(int0) != 3))) {
            int20 = script2109(int0, 1);
            int21 = script2109(int0, 2);
            int22 = script2109(int0, 3);
            int23 = script2109(int0, 7);
            int31 = script2109(varclient_2239, 1);
            int32 = script2109(varclient_2239, 2);
            int33 = script2109(varclient_2239, 3);
            int34 = script2109(varclient_2239, 7);
            if ((int20 > 0)) {
                if ((varclient_2239 == -1)) {
                    string7 = "<col=00ff00>";
                } else if ((int8 != int24)) {
                    string7 = "<col=00ffff>";
                } else if ((int20 > int31)) {
                    string7 = "<col=00ff00>";
                } else if ((int20 < int31)) {
                    string7 = "<col=ff0000>";
                } else {
                    string7 = string4;
                };
                if ((varbitplayer_27168 == 0)) {
                    int45 = script7235(`Melee Accuracy Bonus: ${string7}${inttostring(int20, 10)}</col>`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`Melee Accuracy Bonus: ${string7}${inttostring((int20 / 10), 10)}${script8002()}${inttostring(MODULO(int20, 10), 10)}</col>`, string3, int2, int3, int4, int45);
                };
            };
            if ((int21 > 0)) {
                if ((varclient_2239 == -1)) {
                    string7 = "<col=00ff00>";
                } else if ((int8 != int24)) {
                    string7 = "<col=00ffff>";
                } else if ((int21 > int32)) {
                    string7 = "<col=00ff00>";
                } else if ((int21 < int32)) {
                    string7 = "<col=ff0000>";
                } else {
                    string7 = string4;
                };
                if ((varbitplayer_27168 == 0)) {
                    int45 = script7235(`Ranged Accuracy Bonus: ${string7}${inttostring(int21, 10)}</col>`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`Ranged Accuracy Bonus: ${string7}${inttostring((int21 / 10), 10)}${script8002()}${inttostring(MODULO(int21, 10), 10)}</col>`, string3, int2, int3, int4, int45);
                };
            };
            if ((int22 > 0)) {
                if ((varclient_2239 == -1)) {
                    string7 = "<col=00ff00>";
                } else if ((int8 != int24)) {
                    string7 = "<col=00ffff>";
                } else if ((int22 > int33)) {
                    string7 = "<col=00ff00>";
                } else if ((int22 < int33)) {
                    string7 = "<col=ff0000>";
                } else {
                    string7 = string4;
                };
                if ((varbitplayer_27168 == 0)) {
                    int45 = script7235(`Magic Accuracy Bonus: ${string7}${inttostring(int22, 10)}</col>`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`Magic Accuracy Bonus: ${string7}${inttostring((int22 / 10), 10)}${script8002()}${inttostring(MODULO(int22, 10), 10)}</col>`, string3, int2, int3, int4, int45);
                };
            };
            if ((int23 > 0)) {
                if ((varclient_2239 == -1)) {
                    string7 = "<col=00ff00>";
                } else if ((int8 != int24)) {
                    string7 = "<col=00ffff>";
                } else if ((int23 > int34)) {
                    string7 = "<col=00ff00>";
                } else if ((int23 < int34)) {
                    string7 = "<col=ff0000>";
                } else {
                    string7 = string4;
                };
                if ((varbitplayer_27168 == 0)) {
                    int45 = script7235(`Necromancy Accuracy Bonus: ${string7}${inttostring(int23, 10)}</col>`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`Necromancy Accuracy Bonus: ${string7}${inttostring((int23 / 10), 10)}${script8002()}${inttostring(MODULO(int23, 10), 10)}</col>`, string3, int2, int3, int4, int45);
                };
            };
        };
        if (((varclient_5121 != -1) && (varclient_5122 != -1))) {
            script20988();
            if (BRANCH_EQUALS(1)) {
                if ((script7239(int8) == 1)) {
                    int45 = script7235(`<sprite=20806> Genesis Essence: Tier ${inttostring(120, 10)} damage and accuracy.`, string3, int2, int3, int4, int45);
                } else {
                    int43 = script11942(int0);
                    if ((int43 > 0)) {
                        int45 = script7235(`<sprite=30343> Innate Mastery: Tier ${inttostring(int12, 10)}`, string3, int2, int3, int4, int45);
                    };
                };
            } else {
                int43 = script11942(int0);
                if ((int43 > 0)) {
                    int45 = script7235(`<sprite=30343> Innate Mastery: Tier ${inttostring(int12, 10)}`, string3, int2, int3, int4, int45);
                };
            };
        };
        if (((varclient_5121 != -1) && (varclient_5122 >= 0))) {
            if ((item_getparam(int0, 7796) != -1)) {
                int45 = script2579(int0, int7, int2, int3, int4, int45);
            } else if (((OC_CATEGORY(int0) == 67) && (item_getparam(int0, 1047) == 1))) {
                int45 = script2579(int0, int7, int2, int3, int4, int45);
            };
            if ((item_getparam(int0, 6663) != -1)) {
                int45 = script14793(int0, int7, int2, int3, int4, int45);
            };
            if ((OC_CATEGORY(int0) == 35)) {
                string13 = inttostring(enum_getvalue(33, 0, 6560, int0), 10);
                if (((item_getparam(int0, 485) == 1265) || (item_getparam(int0, 485) == 1300))) {
                    if ((STAT_BASE(8 as stat) >= struct_getparam(28972, 2212))) {
                        string13 = inttostring((enum_getvalue(33, 0, 6560, int0) + 2), 10);
                    };
                } else if ((((OC_HASVAROBJ(int0) == 1) && (item_getparam(int0, 485) == 1300)) && (STAT_BASE(8 as stat) >= struct_getparam(28972, 2212)))) {
                    string13 = inttostring((enum_getvalue(33, 0, 6560, int0) + 2), 10);
                };
                int45 = script7235(`Cutting power: Tier ${string13}`, string3, int2, int3, int4, int45);
            };
        };
        script1925(int0);
        string13 = [];
        if ((strcmp(string13, "") != 0)) {
            int45 = script7235(`Requires: ${string4}${string13}</col>`, string3, int2, int3, int4, int45);
        };
        int47 = int45;
        stack(int2);
        stack(int3);
        stack(int4);
        stack(int46);
        script1918(int45);
        [int45, int48] = [];
        if ((item_getparam(int0, 8928) != -1)) {
            int45 = script7235(`Passive: ${struct_getparam(item_getparam(int0, 8928), 2794)}<br>${script17663(int0)}`, string3, int2, int3, int4, int45);
        };
        if ((item_getparam(int0, 5387) == 1)) {
            int45 = script7235("Has a chance to double a drop.", string3, int2, int3, int4, int45);
        };
        int39 = item_getparam(int0, 6186);
        if ((int39 != -1)) {
            if (((item_getparam(int0, 3793) == 1) && (item_getparam(int0, 3203) != -1))) {
                int45 = script7235("When repaired:", string4, int2, int3, int4, int45);
                string12 = "";
            };
            string10 = script8240(int39, -1);
            string11 = script17662(int39, -1);
            if ((STRING_LENGTH(string11) > 0)) {
                string11 = strconcat("<br>", string11);
            };
            if ((strcmp(struct_getparam(int39, 2794), "") != 0)) {
                if ((varbitplayer_27168 == 1)) {
                    if ((strcmp(struct_getparam(int39, 7998), "") != 0)) {
                        int45 = script7235(`${string12}${struct_getparam(int39, 2794)}: ${string10}${struct_getparam(int39, 7998)}${string11}`, string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235(`${string12}${struct_getparam(int39, 2794)}: ${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
                    };
                } else {
                    int45 = script7235(`${string12}${struct_getparam(int39, 2794)}: ${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
                };
            } else if ((varbitplayer_27168 == 1)) {
                if ((strcmp(struct_getparam(int39, 7998), "") != 0)) {
                    int45 = script7235(`${string12}${string10}${struct_getparam(int39, 7998)}${string11}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`${string12}${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
                };
            } else {
                int45 = script7235(`${string12}${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
            };
        };
        if ((strcmp(item_getparam(int0, 3200), "") != 0)) {
            string10 = script8240(-1, int0);
            if ((script4148() == 1)) {
                if ((strcmp(item_getparam(int0, 8572), "") != 0)) {
                    int45 = script7235(`${string10}${item_getparam(int0, 8572)}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`${string10}${item_getparam(int0, 3200)}`, string3, int2, int3, int4, int45);
                };
            } else {
                int45 = script7235(`${string10}${item_getparam(int0, 3200)}`, string3, int2, int3, int4, int45);
            };
        };
        if ((int6 == 819)) {
            if ((STRING_LENGTH(item_getparam(int0, 4085)) > 0)) {
                int45 = script7235(item_getparam(int0, 4085), string3, int2, int3, int4, int45);
            };
            if ((STRING_LENGTH(item_getparam(int0, 2231)) > 0)) {
                int45 = script7235(item_getparam(int0, 2231), string3, int2, int3, int4, int45);
            };
        };
        if (((item_getparam(int0, 3824) == 1) && (STRING_LENGTH(OC_DESC(int0)) > 0))) {
            int45 = script7235(OC_DESC(int0), string3, int2, int3, int4, int45);
        };
        if ((item_getparam(int0, 6845) == 1)) {
            if ((script12676(int0) == 1)) {
                int45 = script7235("Enchantment Effect:", string3, int2, int3, int4, int45);
                int45 = script7235(struct_getparam(item_getparam(int0, 6846), 2795), string3, int2, int3, int4, int45);
            } else {
                int45 = script7235("Enchantment Effect:", string5, int2, int3, int4, int45);
                int45 = script7235(`Requires: ${OC_NAME(item_getparam(int0, 6848))}.`, string5, int2, int3, int4, int45);
                int45 = script7235(struct_getparam(item_getparam(int0, 6847), 2795), string5, int2, int3, int4, int45);
            };
        };
        int39 = item_getparam(int0, 3203);
        if ((int39 != -1)) {
            int45 = script7235(`Item Set: ${struct_getparam(int39, 2794)}`, string3, int2, int3, int4, int45);
            int45 = script6554(int45, int2, int3, int4, int39, string9, string4, string5, int19, int0);
        };
        if ((item_getparam(int0, 4338) != -1)) {
            if ((item_getparam(item_getparam(int0, 4338), 4329) == 1)) {
                int45 = script7235(`Special Attack: ${script17461(item_getparam(int0, 4338))}`, string3, int2, int3, int4, int45);
            };
        } else if ((item_getparam(int0, 4329) == 1)) {
            int45 = script7235(`Special Attack: ${script17461(int0)}`, string3, int2, int3, int4, int45);
        } else if ((((OC_CATEGORY(int0) == 4700) && (varclient_5121 != -1)) && (varclient_5122 != -1))) {
            int45 = script7235(`Special Attack: ${script15097(varclient_5121, varclient_5122)}`, string3, int2, int3, int4, int45);
        };
        script1919(int47, int45, int48, int46, int3, int4);
        int45 = [];
        int47 = int45;
        stack(int2);
        stack(int3);
        stack(int4);
        stack(int46);
        script1918(int45);
        [int45, int48] = [];
        if ((((varclient_5121 != -1) && (varclient_5122 >= 0)) && (script12070(int0) == 1))) {
            int17 = INV_GETVAR(varclient_5121, varclient_5122, 30212);
            int18 = script12071(int17);
            int45 = script7236("Item Level", int18, int7, "", int2, int3, int4, int45);
            if ((int18 < 20)) {
                int45 = script7235(`Item XP: ${TOSTRING_LOCALISED(int17, 1)}/${TOSTRING_LOCALISED(script12074((int18 + 1)), 1)}`, string3, int2, int3, int4, int45);
            } else {
                int45 = script7235(`Item XP: ${TOSTRING_LOCALISED(int17, 1)}`, string3, int2, int3, int4, int45);
            };
            if ((script12080(item_getparam(int0, 5524)) == 1)) {
                if (((varbitplayer_49710 == 0) || (varbitplayer_49710 == 1))) {
                    int45 = script12197(int0, varclient_5121, varclient_5122, int2, int3, int4, int45);
                };
                if (((varbitplayer_49710 == 0) || (varbitplayer_49710 == 2))) {
                    int45 = script15935(int0, varclient_5121, varclient_5122, int2, int3, int4, int45, string3);
                };
            };
        };
        script1919(int47, int45, int48, int46, int3, int4);
        int45 = [];
    } else {
        int39 = item_getparam(int0, 6186);
        if ((int39 != -1 as struct)) {
            string10 = script8240(int39, -1);
            string11 = script17662(int39, -1);
            if ((STRING_LENGTH(string11) > 0)) {
                string11 = strconcat("<br>", string11);
            };
            if ((strcmp(struct_getparam(int39, 2794), "") != 0)) {
                if ((varbitplayer_27168 == 1)) {
                    if ((strcmp(struct_getparam(int39, 7998), "") != 0)) {
                        int45 = script7235(`${string12}${struct_getparam(int39, 2794)}: ${string10}${struct_getparam(int39, 7998)}${string11}`, string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235(`${string12}${struct_getparam(int39, 2794)}: ${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
                    };
                } else {
                    int45 = script7235(`${string12}${struct_getparam(int39, 2794)}: ${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
                };
            } else if ((varbitplayer_27168 == 1)) {
                if ((strcmp(struct_getparam(int39, 7998), "") != 0)) {
                    int45 = script7235(`${string12}${string10}${struct_getparam(int39, 7998)}${string11}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235(`${string12}${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
                };
            } else {
                int45 = script7235(`${string12}${string10}${struct_getparam(int39, 2795)}${string11}`, string3, int2, int3, int4, int45);
            };
        };
    };
    int47 = int45;
    if ((OC_WEARPOS(int0) != -1)) {
        stack(int2);
        stack(int3);
        stack(int4);
        stack(int46);
        script1918(int45);
        [int45, int48] = [];
    };
    if ((int35 > 0)) {
        if (((item_getparam(int0, 2281) == -1) || (item_getparam(int0, 2970) > 1))) {
            string7 = "<col=00ff00>";
            int35 = script7246(int0);
            if (((int0 == 20429) && (varbitplayer_1899 == 0))) {
                int35 = SCALE(int35, 2475, 2800);
            };
            if (((varbitplayer_27168 == 1) && (varclient_1533 != 1))) {
                int35 = (int35 / 10);
            };
            if ((item_getparam(int0, 2972) > 0)) {
                int45 = script7235("Heals: <col=00ff00>???</col>", string3, int2, int3, int4, int45);
            } else {
                int45 = script7236("Heals", int35, int7, string7, int2, int3, int4, int45);
            };
            if ((item_getparam(int0, 6924) > 0)) {
                int45 = script7235(`Allows overhealing up to <col=00ff00>${inttostring(item_getparam(int0, 6924), 10)}%</col> of your maximum <sprite=18851><nbsp><col=ED705A>Life<nbsp>Points</col>.`, string3, int2, int3, int4, int45);
            };
            if (((item_getparam(int0, 4653) > 0) && (STRING_LENGTH(item_getparam(int0, 4797)) > 0))) {
                int45 = script7235(`Regenerates <col=00ff00>${inttostring(item_getparam(int0, 4653), 10)} health</col> every <col=00ffff>1.2 seconds</col> over <col=00ffff>${item_getparam(int0, 4797)} seconds</col>.`, string3, int2, int3, int4, int45);
            };
            int35 = script4000(int0);
            if ((int35 > 0)) {
                int45 = script7236("Prayer points", int35, int7, string7, int2, int3, int4, int45);
            };
            if ((item_getparam(int0, 4342) == 0)) {
                script21028();
                int45 = script7235(`${script18556()} while in combat.`, string3, int2, int3, int4, int45);
            };
        };
    };
    if ((item_getparam(int0, 3698) != 0)) {
        string7 = "<col=00ff00>";
        int35 = item_getparam(int0, 3698);
        if (((varbitplayer_27168 == 1) && (varclient_1533 != 1))) {
            int35 = (int35 / 10);
        };
        int45 = script7236("Heals", int35, int7, string7, int2, int3, int4, int45);
    };
    if ((item_getparam(int0, 3702) != 0)) {
        int45 = script7235(`Constitution requirement: ${inttostring(item_getparam(int0, 3702), 10)}`, string3, int2, int3, int4, int45);
    };
    if ((item_getparam(int0, 4245) != 0)) {
        int11 = item_getparam(int0, 4245);
        if (((varbitplayer_27168 == 1) && (varclient_1533 != 1))) {
            int11 = (int11 / 10);
        };
        int45 = script7235(`Deals ${inttostring(int11, 10)} damage to the last opponent that attacked you.`, string3, int2, int3, int4, int45);
    };
    if ((item_getparam(int0, 3674) != 0)) {
        string7 = "<col=00ff00>";
        int35 = item_getparam(int0, 3674);
        if (((varbitplayer_27168 == 1) && (varclient_1533 != 1))) {
            int35 = (int35 / 10);
        };
        int45 = script7236("Heals", int35, int7, string7, int2, int3, int4, int45);
    };
    if ((item_getparam(int0, 3683) != 0)) {
        int45 = script7235(`Constitution level requirement: ${inttostring(item_getparam(int0, 3683), 10)}`, string3, int2, int3, int4, int45);
    };
    if ((item_getparam(int0, 3675) != 0)) {
        int45 = script7235(`Will offer to open a Daemonheim skill door which has requirements you don't meet, within ${inttostring(item_getparam(int0, 3675), 10)} skill levels.`, string3, int2, int3, int4, int45);
    };
    var int49 = -1;
    if ((item_getparam(int0, 3697) != 0)) {
        int10 = SCALE(item_getparam(int0, 3697), 100, 60);
        int45 = script7235(`Extends the duration of your gravestone by ${inttostring(int10, 10)} seconds, up to a maximum of 5 minutes.`, string3, int2, int3, int4, int45);
    };
    if ((item_getparam(int0, 3699) != 0)) {
        int45 = script7235(`When equipped, will transport up to ${inttostring(item_getparam(int0, 3699), 10)} received items to the bank before depleting.`, string3, int2, int3, int4, int45);
    };
    stack(348240);
    stack(int0);
    DB_FIND(0);
    int49 = dbrow_findnext();
    if ((int49 != -1)) {
        int45 = script7235(script3956(int49), string3, int2, int3, int4, int45);
        int49 = -1;
    };
    stack(348256);
    stack(int0);
    DB_FIND(0);
    int49 = dbrow_findnext();
    if ((int49 != -1)) {
        int45 = script7235(script5521(int49), string3, int2, int3, int4, int45);
        int49 = -1;
    };
    stack(1515584);
    stack(int0);
    DB_FIND(0);
    int49 = dbrow_findnext();
    if ((int49 != -1)) {
        int45 = script7235(script15086(int49), string3, int2, int3, int4, int45);
        int49 = -1;
    };
    if ((varbitplayer_42534 == 0)) {
        int39 = item_getparam(int0, 2281);
        if (((int0 == 41081) && (varplayer_7253 != -1))) {
            int39 = item_getparam(varplayer_7253, 2281);
        };
        if ((int39 != -1)) {
            int39 = struct_getparam(int39, 7601);
            if ((int39 != -1)) {
                int45 = script7235(script4744(int39, 1), string3, int2, int3, int4, int45);
                int39 = -1;
            };
        } else {
            int39 = item_getparam(int0, 7601);
            if (((int0 == 41081) && (varplayer_7253 != -1))) {
                int39 = item_getparam(varplayer_7253, 7601);
            };
            if ((int39 != -1)) {
                int45 = script7235(script4744(int39, 1), string3, int2, int3, int4, int45);
                int39 = -1;
            };
        };
    };
    switch (OC_CATEGORY(int0)) {
        case 4480: {
            int45 = script7235(script6345(int0), string3, int2, int3, int4, int45);
            break;
        }
        case 3017:
        case 3018:
        case 3015: {
            int45 = script7235("Automatically consumed when you are damaged to under half your life points.", string3, int2, int3, int4, int45);
            break;
        }
        case 3025:
        case 3023: {
            int45 = script7235("Automatically consumed on death.", string3, int2, int3, int4, int45);
            break;
        }
        case 3024:
        case 3022: {
            int45 = script7235("Automatically consumed on death if equipped.", string3, int2, int3, int4, int45);
            break;
        }
        case 3019: {
            int45 = script7235("Automatically consumed on death if equipped, or if you equip it while you have an active gravestone.", string3, int2, int3, int4, int45);
            break;
        }
    };
    if (((varclient_5121 != -1) && (varclient_5122 >= 0))) {
        if ((item_getparam(int0, 5553) != 0)) {
            if (((varbitplayer_49710 == 0) || (varbitplayer_49710 == 1))) {
                int45 = script12197(int0, varclient_5121, varclient_5122, int2, int3, int4, int45);
            };
            if (((varbitplayer_49710 == 0) || (varbitplayer_49710 == 2))) {
                int45 = script15935(int0, varclient_5121, varclient_5122, int2, int3, int4, int45, string3);
            };
        };
        if ((((item_getparam(int0, 6810) == 1) && (varclient_5121 != -1)) && (varclient_5122 >= 0))) {
            if ((OC_CATEGORY(int0) == 4430)) {
                if ((INV_GETVAR(varclient_5121, varclient_5122, 42932) > 0)) {
                    int45 = script7235(`<col=00ff00>${enum_getvalue(0, 36, 15018, INV_GETVAR(varclient_5121, varclient_5122, 42932))}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("<col=ff0000>Empty slot", string3, int2, int3, int4, int45);
                };
                if ((INV_GETVAR(varclient_5121, varclient_5122, 42933) > 0)) {
                    int45 = script7235(`<col=00ff00>${enum_getvalue(0, 36, 15018, INV_GETVAR(varclient_5121, varclient_5122, 42933))}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("<col=ff0000>Empty slot", string3, int2, int3, int4, int45);
                };
                if ((INV_GETVAR(varclient_5121, varclient_5122, 42934) > 0)) {
                    int45 = script7235(`<col=00ff00>${enum_getvalue(0, 36, 15018, INV_GETVAR(varclient_5121, varclient_5122, 42934))}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("<col=ff0000>Empty slot", string3, int2, int3, int4, int45);
                };
                if ((INV_GETVAR(varclient_5121, varclient_5122, 42935) > 0)) {
                    int45 = script7235(`<col=00ff00>${enum_getvalue(0, 36, 15018, INV_GETVAR(varclient_5121, varclient_5122, 42935))}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("<col=ff0000>Empty slot", string3, int2, int3, int4, int45);
                };
                if ((INV_GETVAR(varclient_5121, varclient_5122, 42936) > 0)) {
                    int45 = script7235(`<col=00ff00>${enum_getvalue(0, 36, 15018, INV_GETVAR(varclient_5121, varclient_5122, 42936))}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("<col=ff0000>Empty slot", string3, int2, int3, int4, int45);
                };
                if ((INV_GETVAR(varclient_5121, varclient_5122, 42937) > 0)) {
                    int45 = script7235(`<col=00ff00>${enum_getvalue(0, 36, 15018, INV_GETVAR(varclient_5121, varclient_5122, 42937))}`, string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("<col=ff0000>Empty slot", string3, int2, int3, int4, int45);
                };
            };
            if ((((int0 != 44540) && (OC_CATEGORY(int0) != 4058)) && (OC_CATEGORY(int0) != 4431))) {
                if (((OC_CATEGORY(int0) != 4430) || (script12676(44542) == 0))) {
                    int35 = INV_GETVAR(varclient_5121, varclient_5122, 30214);
                    int45 = script7236("Charges remaining", int35, int7, "", int2, int3, int4, int45);
                };
            };
        };
        if ((int0 == 41081)) {
            if ((varplayer_7253 != -1)) {
                int39 = item_getparam(varplayer_7253, 2281);
                string1 = struct_getparam(int39, 2524);
                int45 = script7235(`Potion stored: ${string1} (${TOSTRING_LOCALISED(varbitplayer_37584, 1)})`, string3, int2, int3, int4, int45);
                if ((varbitplayer_37583 == 0)) {
                    int45 = script7235("Device status: Off", string3, int2, int3, int4, int45);
                } else {
                    int45 = script7235("Device status: On", string3, int2, int3, int4, int45);
                };
            } else {
                int45 = script7235("Potion stored: Nothing!", string3, int2, int3, int4, int45);
            };
        };
        if ((OC_WEARPOS(int0) == -1)) {
            if ((item_getparam(int0, 7796) != -1)) {
                int45 = script2579(int0, int7, int2, int3, int4, int45);
            } else if (((OC_CATEGORY(int0) == 67) && (item_getparam(int0, 1047) == 1))) {
                int45 = script2579(int0, int7, int2, int3, int4, int45);
            };
            if ((item_getparam(int0, 6663) != -1)) {
                int45 = script14793(int0, int7, int2, int3, int4, int45);
            };
        };
        if ((OC_CATEGORY(int0) == 5694)) {
            [int11, int13, int15] = script4705(item_getparam(int0, 9432));
            int45 = script7235(`Seeds required: <col=FF00>${inttostring(item_getparam(int0, 9433), 10)}`, string3, int2, int3, int4, int45);
            int45 = script7235(`Time to trap: <col=FF00>${script5729(-1, int13, int15, 0, 0)} seconds`, string3, int2, int3, int4, int45);
        };
        if (((item_getparam(int0, 6833) == 1) || (script4034(int0) == 1))) {
            int45 = script13776(int0, int3, int4, int45);
        };
        if ((item_getparam(int0, 667) != 0)) {
            if (((int0 == 27616) || (int0 == 27617))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18238, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 27618) || (int0 == 27619))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18242, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 27622) || (int0 == 27623))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18250, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 27620) || (int0 == 27621))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18246, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 27624) || (int0 == 27625))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18254, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 31089) || (int0 == 31090))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_21930, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 31091) || (int0 == 31092))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_21934, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 31093) || (int0 == 31094))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_21938, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_21951)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_21951 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 31095) || (int0 == 31096))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_21942, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_21951)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_21951 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 31097) || (int0 == 31098))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_21946, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_21951)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_21951 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 31099) || (int0 == 31100))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_21950, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 35277) || (int0 == 35278))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_26736, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_28874)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_28874 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 35279) || (int0 == 35280))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_26740, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 35281) || (int0 == 35282))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_26744, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_28875)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_28875 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 35285) || (int0 == 35286))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_28865, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_28877)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_28877 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 35287) || (int0 == 35288))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_28869, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_28878)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_28878 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 35289) || (int0 == 35290))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_28873, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_28879)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_28879 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 35283) || (int0 == 35284))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_28861, 1)}`, string3, int2, int3, int4, int45);
                if ((DATE_RUNEDAY() < varbitplayer_28876)) {
                    int45 = script7235(`Days until task can be forced: ${TOSTRING_LOCALISED((varbitplayer_28876 - DATE_RUNEDAY()), 1)}`, string3, int2, int3, int4, int45);
                };
            };
            if (((int0 == 28686) || (int0 == 28687))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18611, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 28688) || (int0 == 28689))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18615, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 28690) || (int0 == 28691))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18619, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 28692) || (int0 == 28693))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18623, 1)}`, string3, int2, int3, int4, int45);
            };
            if (((int0 == 28694) || (int0 == 28695))) {
                int45 = script7235(`Kills: ${TOSTRING_LOCALISED(varbitplayer_18627, 1)}`, string3, int2, int3, int4, int45);
            };
        };
        if ((OC_HASVAROBJ(int0) == 1)) {
            switch (int0) {
                case 20120: {
                    if ((int0 == 20120)) {
                        int18 = INV_GETVAR(varclient_5121, varclient_5122, 15191);
                        int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 40408:
                case 42892: {
                    int41 = enum_getvalue(0, 32, 12737, INV_GETVAR(varclient_5121, varclient_5122, 36325));
                    string1 = struct_getparam(enum_getvalue(32, 73, 12740, int41), 6600);
                    int45 = script7235(`Soul contained: ${string1}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 41076: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 37518);
                    int45 = script7235(`Charges remaining: ${inttostring((10 - int18), 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 41078: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 37519);
                    int45 = script7235(`Charges remaining: ${inttostring((10 - int18), 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 41083: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 37521);
                    int35 = INV_GETVAR(varclient_5121, varclient_5122, 37522);
                    int17 = INV_GETVAR(varclient_5121, varclient_5122, 37523);
                    int45 = script7235(`Empty divine charges stored: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    int45 = script7235(`Divine charges stored: ${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                    int45 = script7235(`Charge container filled: ${inttostring(script12422(int17, 30000, 100), 10)}%`, string3, int2, int3, int4, int45);
                    break;
                }
                case 41085: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 37520);
                    int45 = script7235(`Charges remaining: ${inttostring((60 - int18), 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 27360: {
                    int39 = enum_getvalue(0, 73, 7319, INV_GETVAR(varclient_5121, varclient_5122, 17956));
                    string1 = enum_getvalue(0, 36, 1563, struct_getparam(int39, 3248));
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 17957);
                    int45 = script7235(`Target to kill: ${string1}`, string3, int2, int3, int4, int45);
                    int45 = script7235(`Kills: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 24205: {
                    int35 = INV_GETVAR(varclient_5121, varclient_5122, 16523);
                    int45 = script7235("Capacity: 18", string3, int2, int3, int4, int45);
                    if ((script14608(2896) == 1)) {
                        int45 = script7235("Charges remaining: <col=00ff00>Infinite - Relic active</col>", string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235(`Charges remaining: ${inttostring(int35, 10)}/756`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 21536: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 5129);
                    int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 42519: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 40136);
                    int45 = script7235(`Doses remaining: ${TOSTRING_LOCALISED(int18, 1)}/${TOSTRING_LOCALISED(2000, 1)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 21576: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 11080);
                    int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 21575: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 11080);
                    int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 42379: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 11080);
                    int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 47068: {
                    int38 = enum_getvalue(0, 33, 15095, INV_GETVAR(varclient_5121, varclient_5122, 43222));
                    if ((int38 != -1)) {
                        int45 = script7235(`Item being created: ${OC_NAME(int38)}`, string3, int2, int3, int4, int45);
                        int45 = script7235(`Current heat: ${TOSTRING_LOCALISED(INV_GETVAR(varclient_5121, varclient_5122, 43225), 1)}/${TOSTRING_LOCALISED(script2547(int38), 1)} (${TOSTRING_LOCALISED(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 43225), script2547(int38), 100), 1)}%)`, string3, int2, int3, int4, int45);
                        int45 = script7235(`Current progress: ${TOSTRING_LOCALISED(INV_GETVAR(varclient_5121, varclient_5122, 43223), 1)}/${TOSTRING_LOCALISED(item_getparam(int38, 7801), 1)} (${TOSTRING_LOCALISED(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 43223), item_getparam(int38, 7801), 100), 1)}%) `, string3, int2, int3, int4, int45);
                        int45 = script7235(`Experience left in item: ${TOSTRING_LOCALISED((INV_GETVAR(varclient_5121, varclient_5122, 43224) / 10), 1)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 58111: {
                    int38 = enum_getvalue(0, 33, 6535, INV_GETVAR(varclient_5121, varclient_5122, 56966));
                    if ((int38 != -1)) {
                        int45 = script7235(`Item being created: ${OC_NAME(int38)}`, string3, int2, int3, int4, int45);
                        int45 = script7235(`Current progress: ${TOSTRING_LOCALISED(INV_GETVAR(varclient_5121, varclient_5122, 56967), 1)}/${TOSTRING_LOCALISED(item_getparam(int38, 9218), 1)} (${TOSTRING_LOCALISED(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 56967), item_getparam(int38, 9218), 100), 1)}%) `, string3, int2, int3, int4, int45);
                        int45 = script7235(`Experience left in item: ${TOSTRING_LOCALISED((INV_GETVAR(varclient_5121, varclient_5122, 56968) / 10), 1)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 45990: {
                    int45 = script7235(`Folding progress: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 43229), 10)}/1001`, string3, int2, int3, int4, int45);
                    break;
                }
                case 47719: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 43749);
                    int35 = (10 + INV_GETVAR(varclient_5121, varclient_5122, 47701));
                    if ((INV_GETVAR(varclient_5121, varclient_5122, 43756) > 0)) {
                        int35 = (int35 + 3);
                    };
                    int17 = INV_GETVAR(varclient_5121, varclient_5122, 43757);
                    int20 = INV_GETVAR(varclient_5121, varclient_5122, 48186);
                    if ((int20 == 1)) {
                        if ((int17 == 1)) {
                            int45 = script7235("Divine Phoenix", string3, int2, int3, int4, int45);
                        } else {
                            int45 = script7235("Phoenix", string3, int2, int3, int4, int45);
                        };
                    } else if ((int17 == 1)) {
                        int45 = script7235("Divine", string3, int2, int3, int4, int45);
                    };
                    if (((int17 == 0) && (int20 == 0))) {
                        int45 = script7235(`Host item: ${enum_getvalue(0, 36, 12899, int18)}`, string3, int2, int3, int4, int45);
                    };
                    int45 = script7235(`Reward rate: ${inttostring((int35 / 10), 10)}.${inttostring(MODULO(int35, 10), 10)}x`, string3, int2, int3, int4, int45);
                    break;
                }
                case 48680: {
                    int45 = script7235(`Doses remaining: ${inttostring((INV_GETVAR(varclient_5121, varclient_5122, 18550) / 500), 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 49978: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 47034);
                    int45 = script7235(`Charges: ${TOSTRING_LOCALISED(int18, 1)}/${TOSTRING_LOCALISED(100000, 1)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 49981: {
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 47034);
                    int45 = script7235(`Charges left: ${TOSTRING_LOCALISED(int18, 1)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 37407: {
                    int45 = script7235(`Charge: ${inttostring(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 31400), 30, 100), 10)}%`, string3, int2, int3, int4, int45);
                    break;
                }
                case 51275: {
                    int45 = script7235(`Charges remaining: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 48985), 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 36619:
                case 36620: {
                    if ((varbitplayer_15960 == 1)) {
                        int45 = script7235("On activation: heals 4% of your maximum life points 10 times over 40 seconds. 5 minute cooldown.", string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235("On activation: heals 4% of your maximum life points 5 times over 20 seconds. 5 minute cooldown.", string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 58325:
                case 58326: {
                    if ((varbitplayer_57039 < 200)) {
                        int45 = script7235(`Elite profane scabarites killed: ${inttostring(varbitplayer_57039, 10)} / ${inttostring(200, 10)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 58493: {
                    int38 = enum_getvalue(0, 33, 7927, INV_GETVAR(varclient_5121, varclient_5122, 57697));
                    if ((int38 != -1)) {
                        int45 = script7235(`Item being created: ${OC_NAME(int38)}`, string3, int2, int3, int4, int45);
                        int45 = script7235(`Current progress: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 57698), 10)}/${inttostring(item_getparam(int38, 9241), 10)} (${inttostring(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 57698), item_getparam(int38, 9241), 100), 10)}%) `, string3, int2, int3, int4, int45);
                        int45 = script7235(`Experience left in item: ${inttostring((((item_getparam(int38, 9241) - INV_GETVAR(varclient_5121, varclient_5122, 57698)) * item_getparam(int38, 9242)) / 10), 10)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 63595: {
                    if (((varbitplayer_49710 == 0) || (varbitplayer_49710 == 1))) {
                        int45 = script12197(int0, varclient_5121, varclient_5122, int2, int3, int4, int45);
                    };
                    if (((varbitplayer_49710 == 0) || (varbitplayer_49710 == 2))) {
                        int45 = script15935(int0, varclient_5121, varclient_5122, int2, int3, int4, int45, string3);
                    };
                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 47034);
                    int45 = script7235(`Charges: ${TOSTRING_LOCALISED(int18, 1)}/${TOSTRING_LOCALISED(1000000, 1)}`, string3, int2, int3, int4, int45);
                    switch (varbitplayer_61611) {
                        case 0: {
                            int45 = script7235("Capacitor mode: Disabled", string3, int2, int3, int4, int45);
                            break;
                        }
                        case 1: {
                            int45 = script7235("Capacitor mode: Charging", string3, int2, int3, int4, int45);
                            break;
                        }
                        case 2: {
                            int45 = script7235("Capacitor mode: Discharging", string3, int2, int3, int4, int45);
                            break;
                        }
                    };
                    break;
                }
                default: {
                    switch (OC_CATEGORY(int0)) {
                        case 5568:
                        case 5569:
                        case 5570: {
                            int38 = enum_getvalue(0, 33, 8465, INV_GETVAR(varclient_5121, varclient_5122, 58104));
                            if ((int38 != -1)) {
                                int45 = script7235(`Item being created: ${OC_NAME(int38)}`, string3, int2, int3, int4, int45);
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 58107) >= script20006(int38))) {
                                    int45 = script7235("<col=ff0000>You have damaged this item. Until you repair it, your progress when working on this item is halved.", string3, int2, int3, int4, int45);
                                } else {
                                    int45 = script7235(`Current miscuts: ${TOSTRING_LOCALISED(INV_GETVAR(varclient_5121, varclient_5122, 58107), 1)}/${TOSTRING_LOCALISED(script20006(int38), 1)} (${TOSTRING_LOCALISED(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 58107), script20006(int38), 100), 1)}%)`, string3, int2, int3, int4, int45);
                                };
                                int45 = script7235(`Current progress: ${TOSTRING_LOCALISED(INV_GETVAR(varclient_5121, varclient_5122, 58105), 1)}/${TOSTRING_LOCALISED(script20005(item_getparam(int38, 9300), int38), 1)} (${TOSTRING_LOCALISED(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 58105), script20005(item_getparam(int38, 9300), int38), 100), 1)}%) `, string3, int2, int3, int4, int45);
                                int45 = script7235(`Experience left in item: ${TOSTRING_LOCALISED((INV_GETVAR(varclient_5121, varclient_5122, 58106) / 10), 1)}`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 4452: {
                            if ((item_getparam(int0, 7804) == 2)) {
                                int45 = script7235(`${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 43230), 10)}/${inttostring(item_getparam(int0, 2665), 10)} rivets applied.`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 5442:
                        case 5506:
                        case 5572: {
                            if ((item_getparam(int0, 9122) > 0)) {
                                if ((item_getparam(int0, 9123) != -1)) {
                                    int45 = script7235(`Item to craft: ${OC_NAME(item_getparam(int0, 9123))}`, string3, int2, int3, int4, int45);
                                };
                                int45 = script7235(`Current progress: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 55926), 10)}/${inttostring(item_getparam(int0, 9122), 10)} (${inttostring(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 55926), item_getparam(int0, 9122), 100), 10)}%) `, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 2804:
                        case 3794: {
                            if ((OC_CATEGORY(int0) == 2804)) {
                                if ((varclient_5121 == 94)) {
                                    if ((INV_GETVAR(varclient_5121, varclient_5122, 17232) == 1)) {
                                        int18 = varbitplayer_17234;
                                    } else {
                                        int18 = INV_GETVAR(varclient_5121, varclient_5122, 17233);
                                    };
                                } else {
                                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 17233);
                                };
                            } else if ((OC_CATEGORY(int0) == 3794)) {
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 30602) == 1)) {
                                    int18 = varbitplayer_30604;
                                } else {
                                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 30603);
                                };
                            };
                            [int11, int13, int15] = script4705(int18);
                            if (((int11 == 0) && (int13 <= 59))) {
                                string6 = "<col=ff0000>";
                            };
                            if ((item_getparam(int0, 8727) != 0)) {
                                int45 = script7235(`<col=00ffff>${inttostring(script2475(item_getparam(int0, 8727)), 10)} second cooldown</col>.`, string3, int2, int3, int4, int45);
                            };
                            if ((item_getparam(int0, 9345) != 1)) {
                                int45 = script7235(`${string6}${script5729(int11, int13, int15, 0, 0)} remaining`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 5087: {
                            int45 = script9716(int0, varclient_5121, varclient_5122, int3, int4, int45, int7);
                            int45 = script10290(int0, varclient_5121, varclient_5122, int2, int3, int4, int45, string3);
                            break;
                        }
                        case 2771:
                        case 2769:
                        case 2770: {
                            int18 = INV_GETVAR(varclient_5121, varclient_5122, 3652);
                            int18 = SCALE(int18, 15000, 1000);
                            if ((int18 == 0)) {
                                int18 = 1;
                            };
                            string1 = inttostring((int18 / 10), 10);
                            string1 = strconcat(string1, `.${inttostring(MODULO(int18, 10), 10)}`);
                            string2 = "<col=ffffff>";
                            if ((int18 <= 250)) {
                                string2 = "<col=ff0000>";
                            } else if ((int18 <= 650)) {
                                string2 = "<col=FFA500>";
                            } else {
                                string2 = "<col=00ff00>";
                            };
                            int45 = script7235(`Item Charge: ${string2}${string1}%`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 3021: {
                            if ((int0 == 44550)) {
                                int45 = script7235(script13424(script734(varbitplayer_35985), `Stored sign of the porter (disabled) charges: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 30214), 10)}/${inttostring(script17012(), 10)}`, `Stored sign of the porter charges: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 30214), 10)}/${inttostring(script17012(), 10)}`), string3, int2, int3, int4, int45);
                            } else {
                                int45 = script7235(`Charges remaining: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 20171), 10)}`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 3411: {
                            int18 = INV_GETVAR(varclient_5121, varclient_5122, 6114);
                            int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 3140: {
                            int18 = INV_GETVAR(varclient_5121, varclient_5122, 20976);
                            int35 = INV_GETVAR(varclient_5121, varclient_5122, 20977);
                            int45 = script7235(`Charges used: ${inttostring(int18, 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 3279: {
                            int18 = INV_GETVAR(varclient_5121, varclient_5122, 25008);
                            int45 = script7235(`Charges remaining: ${inttostring((100 - int18), 10)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 4058: {
                            int18 = INV_GETVAR(varclient_5121, varclient_5122, 34484);
                            int45 = script7235(`Charges remaining: ${TOSTRING_LOCALISED(int18, 1)}/${TOSTRING_LOCALISED(enum_getvalue(33, 0, 11952, int0), 1)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 4299: {
                            int18 = SCALE(((INV_GETVAR(varclient_5121, varclient_5122, 40237) + INV_GETVAR(varclient_5121, varclient_5122, 40238)) + INV_GETVAR(varclient_5121, varclient_5122, 40239)), item_getparam(int0, 4535), 100);
                            int45 = script7235(`Bag filled: ${inttostring(int18, 10)}%`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 4320: {
                            int18 = MIN(MAX(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 40679), item_getparam(int0, 7176), 100), 0), 99);
                            int45 = script7235(`Jar filled: ${inttostring(int18, 10)}%`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 4322: {
                            int35 = item_getparam(int0, 7176);
                            if ((int0 == 42907)) {
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 40680) == int35)) {
                                    if ((INV_GETVAR(varclient_5121, varclient_5122, 40681) == int35)) {
                                        if ((INV_GETVAR(varclient_5121, varclient_5122, 40682) == int35)) {
                                            if ((INV_GETVAR(varclient_5121, varclient_5122, 40683) == int35)) {
                                                if ((INV_GETVAR(varclient_5121, varclient_5122, 40684) == int35)) {
                                                    int45 = script7235("Memories successfully recovered", string3, int2, int3, int4, int45);
                                                } else {
                                                    int45 = script7235(`Lustrous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40680), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                    int45 = script7235(`Brilliant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40681), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                    int45 = script7235(`Radiant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40682), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                    int45 = script7235(`Luminous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40683), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                    int45 = script7235(`Incandescent data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40684), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                };
                                            } else {
                                                int45 = script7235(`Lustrous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40680), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                int45 = script7235(`Brilliant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40681), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                int45 = script7235(`Radiant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40682), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                int45 = script7235(`Luminous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40683), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                                int45 = script7235(`Incandescent data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40684), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                            };
                                        } else {
                                            int45 = script7235(`Lustrous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40680), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                            int45 = script7235(`Brilliant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40681), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                            int45 = script7235(`Radiant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40682), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                            int45 = script7235(`Luminous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40683), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                            int45 = script7235(`Incandescent data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40684), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                        };
                                    } else {
                                        int45 = script7235(`Lustrous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40680), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                        int45 = script7235(`Brilliant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40681), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                        int45 = script7235(`Radiant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40682), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                        int45 = script7235(`Luminous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40683), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                        int45 = script7235(`Incandescent data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40684), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                    };
                                } else {
                                    int45 = script7235(`Lustrous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40680), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                    int45 = script7235(`Brilliant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40681), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                    int45 = script7235(`Radiant data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40682), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                    int45 = script7235(`Luminous data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40683), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                    int45 = script7235(`Incandescent data recovered: ${inttostring(INV_GETVAR(varclient_5121, varclient_5122, 40684), 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                };
                            } else {
                                int18 = INV_GETVAR(varclient_5121, varclient_5122, 40679);
                                if ((int18 == int35)) {
                                    int45 = script7235("Memory successfully recovered", string3, int2, int3, int4, int45);
                                } else {
                                    int45 = script7235(`Data recovered: ${inttostring(int18, 10)}/${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                };
                            };
                            break;
                        }
                        case 5813: {
                            int18 = MIN(MAX(SCALE(varbitplayer_62039, 1000, 100), 0), 100);
                            string2 = "<col=ffffff>";
                            string13 = inttostring(int18, 10);
                            if ((int18 <= 50)) {
                                string2 = "<col=ff0000>";
                                string13 = `${string2}${string13}${string1}%`;
                            } else if ((int18 < 100)) {
                                string2 = "<col=FFA500>";
                                string13 = `${string2}${string13}${string1}%`;
                            } else {
                                string2 = "<col=00ff00>";
                                string13 = "Full";
                                string13 = `${string2}${string13}${string1}`;
                            };
                            int45 = script7235(`Imaging status: ${string13}`, string3, int2, int3, int4, int45);
                            if ((varbitplayer_62056 > 0)) {
                                int49 = -1;
                                stack(1589248);
                                stack(varbitplayer_62056);
                                DB_FIND(0);
                                int49 = dbrow_findnext();
                                if ((int49 != -1)) {
                                    string13 = dbrow_getfield(int49, 1589312, 0);
                                    int45 = script7235(`Attuned mural: ${string13}`, string3, int2, int3, int4, int45);
                                };
                            };
                            break;
                        }
                        case 5814: {
                            int35 = INV_GETVAR(varclient_5121, varclient_5122, 62023);
                            int45 = script7236("Charges remaining", int35, int7, "", int2, int3, int4, int45);
                            break;
                        }
                        case 4359: {
                            if ((varclient_5121 == 90)) {
                                if ((varclient_6492 == 1)) {
                                    int45 = script7235(`Name: ${script1004(int0)}`, string3, int2, int3, int4, int45);
                                    if ((INVOTHER_GETVAR(varclient_5121, varclient_5122, 41803) == 0)) {
                                        int45 = script7235("Gender: Male", string3, int2, int3, int4, int45);
                                    } else {
                                        int45 = script7235("Gender: Female", string3, int2, int3, int4, int45);
                                    };
                                    if ((INVOTHER_GETVAR(varclient_5121, varclient_5122, 41805) == 1)) {
                                        int45 = script7235("Shiny!", string3, int2, int3, int4, int45);
                                    };
                                    int45 = script7235(`Growth stage: ${script1005(int0)}`, string3, int2, int3, int4, int45);
                                    int45 = script7235("", string3, int2, int3, int4, int45);
                                    int45 = script7235(script1006(int0), string3, int2, int3, int4, int45);
                                    if ((INVOTHER_GETVAR(varclient_5121, varclient_5122, 41808) > 0)) {
                                        int45 = script7235(script1007(int0), string3, int2, int3, int4, int45);
                                    };
                                    if ((INVOTHER_GETVAR(varclient_5121, varclient_5122, 41809) > 0)) {
                                        int45 = script7235(script1008(int0), string3, int2, int3, int4, int45);
                                    };
                                } else {
                                    int45 = script7235(`Name: ${script999(int0)}`, string3, int2, int3, int4, int45);
                                    if ((INV_GETVAR(varclient_5121, varclient_5122, 41803) == 0)) {
                                        int45 = script7235("Gender: Male", string3, int2, int3, int4, int45);
                                    } else {
                                        int45 = script7235("Gender: Female", string3, int2, int3, int4, int45);
                                    };
                                    if ((INV_GETVAR(varclient_5121, varclient_5122, 41805) == 1)) {
                                        int45 = script7235("Shiny!", string3, int2, int3, int4, int45);
                                    };
                                    int45 = script7235(`Growth stage: ${script1000(int0)}`, string3, int2, int3, int4, int45);
                                    int45 = script7235("", string3, int2, int3, int4, int45);
                                    int45 = script7235(script1001(int0), string3, int2, int3, int4, int45);
                                    if ((INV_GETVAR(varclient_5121, varclient_5122, 41808) > 0)) {
                                        int45 = script7235(script1002(int0), string3, int2, int3, int4, int45);
                                    };
                                    if ((INV_GETVAR(varclient_5121, varclient_5122, 41809) > 0)) {
                                        int45 = script7235(script1003(int0), string3, int2, int3, int4, int45);
                                    };
                                };
                            } else {
                                int45 = script7235(`Name: ${script999(int0)}`, string3, int2, int3, int4, int45);
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 41803) == 0)) {
                                    int45 = script7235("Gender: Male", string3, int2, int3, int4, int45);
                                } else {
                                    int45 = script7235("Gender: Female", string3, int2, int3, int4, int45);
                                };
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 41805) == 1)) {
                                    int45 = script7235("Shiny!", string3, int2, int3, int4, int45);
                                };
                                int45 = script7235(`Growth stage: ${script1000(int0)}`, string3, int2, int3, int4, int45);
                                int45 = script7235("", string3, int2, int3, int4, int45);
                                int45 = script7235(script1001(int0), string3, int2, int3, int4, int45);
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 41808) > 0)) {
                                    int45 = script7235(script1002(int0), string3, int2, int3, int4, int45);
                                };
                                if ((INV_GETVAR(varclient_5121, varclient_5122, 41809) > 0)) {
                                    int45 = script7235(script1003(int0), string3, int2, int3, int4, int45);
                                };
                            };
                            break;
                        }
                        case 4431: {
                            string13 = script10184();
                            int45 = script7235(string13, string3, int2, int3, int4, int45);
                            int35 = INV_GETVAR(varclient_5121, varclient_5122, 30214);
                            int45 = script7236("Charges remaining:", int35, int7, "", int2, int3, int4, int45);
                            break;
                        }
                        case 5155: {
                            string13 = "Meals eaten:";
                            int45 = script7235(string13, string3, int2, int3, int4, int45);
                            int43 = INV_GETVAR(varclient_5121, varclient_5122, 4333);
                            if ((int43 == 0)) {
                                string13 = "None!";
                                int45 = script7235(string13, string3, int2, int3, int4, int45);
                            } else {
                                if ((TESTBIT(int43, 0) == 1)) {
                                    string13 = "-Berry mush";
                                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                                };
                                if ((TESTBIT(int43, 1) == 1)) {
                                    string13 = "-Beany mush";
                                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                                };
                                if ((TESTBIT(int43, 2) == 1)) {
                                    string13 = "-Cerealy mush";
                                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                                };
                                if ((TESTBIT(int43, 3) == 1)) {
                                    string13 = "-Rooty mush";
                                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                                };
                            };
                            break;
                        }
                        case 5235: {
                            int18 = INV_GETVAR(varclient_5121, varclient_5122, 18411);
                            int45 = script7235(`Corruption stored: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 5315: {
                            int45 = script7235(script17493(varclient_5121, int0, varclient_5122, 1), string3, int2, int3, int4, int45);
                            break;
                        }
                        case 5445: {
                            if ((INV_GETVAR(varclient_5121, varclient_5122, 18550) == 0)) {
                                string13 = "<col=FF0000>";
                            } else {
                                string13 = "<col=FF00>";
                            };
                            int45 = script7235(`Charges remaining: ${string13}${TOSTRING_LOCALISED(INV_GETVAR(varclient_5121, varclient_5122, 18550), 1)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 35: {
                            if ((OC_WEARPOS(int0) == -1)) {
                                string13 = inttostring(enum_getvalue(33, 0, 6560, int0), 10);
                                if ((((item_getparam(int0, 485) == 1265) || (item_getparam(int0, 485) == 1300)) || (item_getparam(int0, 485) == 1300))) {
                                    if ((STAT_BASE(8 as stat) >= struct_getparam(28972, 2212))) {
                                        string13 = inttostring((enum_getvalue(33, 0, 6560, int0) + 2), 10);
                                    };
                                };
                                int45 = script7235(`Cutting power: Tier ${string13}`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        default: {
                            if ((item_getparam(int0, 369) == 4)) {
                                int18 = MIN(MAX(SCALE(INV_GETVAR(varclient_5121, varclient_5122, 6139), item_getparam(int0, 368), 100), 1), 99);
                                int45 = script7235(`${item_getparam(int0, 6170)} filled: ${inttostring(int18, 10)}%`, string3, int2, int3, int4, int45);
                            } else if ((item_getparam(int0, 4563) == 1)) {
                                int18 = script670(varclient_5121, varclient_5122, int0);
                                if ((int18 == 0)) {
                                    int18 = 100;
                                } else {
                                    int18 = (100 - (int18 / (item_getparam(int0, 3385) / 100)));
                                    if ((int18 == 100)) {
                                        int18 = 99;
                                    };
                                };
                                string1 = inttostring(int18, 10);
                                string2 = "<col=ffffff>";
                                if ((int18 <= 25)) {
                                    string2 = "<col=ff0000>";
                                } else if ((int18 <= 65)) {
                                    string2 = "<col=FFA500>";
                                } else {
                                    string2 = "<col=00ff00>";
                                };
                                int45 = script7235(`Item Charge: ${string2}${string1}%`, string3, int2, int3, int4, int45);
                            } else if ((item_getparam(int0, 1324) == 1)) {
                                if ((item_getparam(int0, 5527) == -1)) {
                                    if ((item_getparam(int0, 3385) >= 1)) {
                                        int18 = script670(varclient_5121, varclient_5122, int0);
                                        if ((item_getparam(int0, 9308) == 1)) {
                                            int18 = MAX(0, (item_getparam(int0, 3385) - int18));
                                            int45 = script7235(`Charges remaining: ${inttostring(int18, 10)}`, string3, int2, int3, int4, int45);
                                        } else {
                                            if ((int18 == 0)) {
                                                int18 = 1000;
                                            } else {
                                                int18 = (1000 - (int18 / (item_getparam(int0, 3385) / 1000)));
                                                if (((int18 == 0) && (item_getparam(int0, 5772) == 0))) {
                                                    int18 = 1;
                                                };
                                                if ((int18 == 1000)) {
                                                    int18 = 999;
                                                };
                                            };
                                            if ((int18 == 0)) {
                                                string1 = "0.0";
                                            } else {
                                                string1 = inttostring((int18 / 10), 10);
                                                string1 = strconcat(string1, `.${inttostring(MODULO(int18, 10), 10)}`);
                                            };
                                            string2 = "<col=ffffff>";
                                            if ((int18 <= 250)) {
                                                string2 = "<col=ff0000>";
                                            } else if ((int18 <= 650)) {
                                                string2 = "<col=FFA500>";
                                            } else {
                                                string2 = "<col=00ff00>";
                                            };
                                            int45 = script7235(`Item Charge: ${string2}${string1}%`, string3, int2, int3, int4, int45);
                                        };
                                    } else if ((item_getparam(int0, 6880) == 0)) {
                                        if ((item_getparam(int0, 5777) != -1)) {
                                            if ((item_getparam(int0, 5778) != -1)) {
                                                if ((OC_WEARPOS(int0) == 3)) {
                                                    int18 = SCALE(INV_GETVAR(varclient_5121, varclient_5122, 507), 3000, 1000);
                                                } else {
                                                    int18 = SCALE(INV_GETVAR(varclient_5121, varclient_5122, 507), 35000, 1000);
                                                };
                                            } else if ((item_getparam(int0, 3112) == 1)) {
                                                int18 = MIN(1000, SCALE(INV_GETVAR(varclient_5121, varclient_5122, 17233), (item_getparam(int0, 3109) / 10), 100));
                                            } else if ((int0 == 24338)) {
                                                int18 = (1000 - SCALE(INV_GETVAR(varclient_5121, varclient_5122, 16238), 6000, 100));
                                            } else if ((OC_CATEGORY(int0) == 3847)) {
                                                int18 = SCALE(INV_GETVAR(varclient_5121, varclient_5122, 31193), item_getparam(int0, 5722), 1000);
                                            } else {
                                                int18 = (1000 - SCALE(INV_GETVAR(varclient_5121, varclient_5122, 15190), 6000, 100));
                                            };
                                        } else if ((item_getparam(int0, 3112) == 1)) {
                                            int18 = MIN(1000, SCALE(INV_GETVAR(varclient_5121, varclient_5122, 17233), (item_getparam(int0, 3109) / 10), 100));
                                        } else if ((int0 == 24338)) {
                                            int18 = (1000 - SCALE(INV_GETVAR(varclient_5121, varclient_5122, 16238), 6000, 100));
                                        } else if ((OC_CATEGORY(int0) == 3847)) {
                                            int18 = SCALE(INV_GETVAR(varclient_5121, varclient_5122, 31193), item_getparam(int0, 5722), 1000);
                                        } else {
                                            int18 = (1000 - SCALE(INV_GETVAR(varclient_5121, varclient_5122, 15190), 6000, 100));
                                        };
                                        if ((int18 == 0)) {
                                            string1 = "0";
                                        } else {
                                            string1 = inttostring((int18 / 10), 10);
                                            string1 = strconcat(string1, `.${inttostring(MODULO(int18, 10), 10)}`);
                                        };
                                        if ((int18 <= 250)) {
                                            string2 = "<col=ff0000>";
                                        } else if ((int18 <= 650)) {
                                            string2 = "<col=FFA500>";
                                        } else {
                                            string2 = "<col=00ff00>";
                                        };
                                        int45 = script7235(`Item Charge: ${string2}${string1}%`, string3, int2, int3, int4, int45);
                                    };
                                } else if ((item_getparam(int0, 1079) >= 1)) {
                                    int18 = INV_GETVAR(varclient_5121, varclient_5122, 2156);
                                    int18 = (1000 - SCALE(int18, 6000, 100));
                                    if ((int18 == 0)) {
                                        int18 = 1;
                                    };
                                    string1 = inttostring((int18 / 10), 10);
                                    string1 = strconcat(string1, `.${inttostring(MODULO(int18, 10), 10)}`);
                                    string2 = "<col=ffffff>";
                                    if ((int18 <= 250)) {
                                        string2 = "<col=ff0000>";
                                    } else if ((int18 <= 650)) {
                                        string2 = "<col=FFA500>";
                                    } else {
                                        string2 = "<col=00ff00>";
                                    };
                                    int45 = script7235(`Item Charge: ${string2}${string1}%`, string3, int2, int3, int4, int45);
                                };
                            } else if ((item_getparam(int0, 6834) >= 1)) {
                                int18 = MIN(MAX(INV_GETVAR(varclient_5121, varclient_5122, 17713), 1), 60000);
                                int35 = SCALE((60000 - int18), 60000, 1000);
                                string2 = "<col=ffffff>";
                                if ((int35 <= 250)) {
                                    string2 = "<col=ff0000>";
                                } else if ((int35 <= 650)) {
                                    string2 = "<col=FFA500>";
                                } else {
                                    string2 = "<col=00ff00>";
                                };
                                int45 = script7235(`Item Charge: ${string2}${inttostring((int35 / 10), 10)}${script8002()}${inttostring(MODULO(int35, 10), 10)}%`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                    };
                    break;
                }
            };
        } else {
            switch (int0) {
                case 44155: {
                    if (((varplayer_3079 >= struct_getparam(40722, 7487)) && (varplayer_3079 <= struct_getparam(40722, 7489)))) {
                        int45 = script7235(`Charges: ${TOSTRING_LOCALISED(varbitplayer_42023, 1)}/${TOSTRING_LOCALISED(4000, 1)}<br>Provides a 2% XP boost while equipped or in your inventory.`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 44210: {
                    int45 = script7235(`Adrenaline stored: ${TOSTRING_LOCALISED((varbitplayer_42160 / 10), 1)}%`, string3, int2, int3, int4, int45);
                    break;
                }
                case 31846: {
                    string1 = enum_getvalue(0, 36, 9197, varbitplayer_22901);
                    int45 = script7235(`Reaper assignment: ${string1}`, string3, int2, int3, int4, int45);
                    if ((varbitplayer_22902 >= 1)) {
                        int18 = script7235(`Kills remaining: ${TOSTRING_LOCALISED(varbitplayer_22902, 1)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 4155: {
                    string1 = enum_getstring(1563, varplayer_185);
                    int45 = script7235(`Slayer assignment: ${string1}`, string3, int2, int3, int4, int45);
                    if ((varplayer_183 >= 1)) {
                        int18 = script7235(`Kills remaining: ${TOSTRING_LOCALISED(varplayer_183, 1)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 41092: {
                    if ((varbitplayer_37578 >= 1)) {
                        int45 = script7235(`Siphons stored: ${TOSTRING_LOCALISED(varbitplayer_37578, 1)}`, string3, int2, int3, int4, int45);
                    };
                    if ((varbitplayer_37579 >= 1)) {
                        int45 = script7235(`Crystal Siphons stored: ${TOSTRING_LOCALISED(varbitplayer_37579, 1)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 5521: {
                    int45 = script7235(`Charges available: ${inttostring(varplayer_3216, 10)}`, string1, int2, int3, int4, int45);
                    break;
                }
                case 43358: {
                    int45 = script7235("Call upon elvish dark magic to restore 37% of your total prayer points over 30 seconds. 5 Minute cooldown between each use.", string3, int2, int3, int4, int45);
                    break;
                }
                case 24135:
                case 24136: {
                    int45 = script7235(`Charges remaining: ${inttostring((item_getparam(int0, 7706) - varbitplayer_15705), 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 51276: {
                    int45 = script7235(`Charges remaining: ${TOSTRING_LOCALISED(60, 1)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 51505: {
                    int45 = script7235(`Charges remaining: ${inttostring(varbitplayer_49361, 10)}%`, string3, int2, int3, int4, int45);
                    break;
                }
                case 52169:
                case 52171:
                case 52172:
                case 51791: {
                    if ((varbitplayer_49720 == 1)) {
                        int45 = script7235(`Damage: <col=FF00>${inttostring(200, 10)}%</col>`, string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235("Damage: <col=FF00>100%</col>", string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 37400: {
                    if ((varbitplayer_49721 == 1)) {
                        int45 = script7235(`Damage: <col=FF00>${inttostring(150, 10)}%</col>`, string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235("Damage: <col=FF00>100%</col>", string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 37408: {
                    if ((varbitplayer_49722 == 1)) {
                        int45 = script7235(`Damage: <col=FF00>${inttostring(150, 10)}%</col>`, string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235("Damage: <col=FF00>100%</col>", string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 14632: {
                    if ((varbitplayer_15960 == 1)) {
                        int45 = script7235("On activation: heals 4% of your maximum life points 10 times over 40 seconds. 5 minute cooldown.", string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235("On activation: heals 4% of your maximum life points 5 times over 20 seconds. 5 minute cooldown.", string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 2572:
                case 20653:
                case 20655:
                case 20657:
                case 20659:
                case 41069: {
                    string13 = script10184();
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 39808:
                case 44558: {
                    string13 = "Provides unlimited teleports to the Varrock Grand Exchange";
                    if ((varplayer_2236 >= 100)) {
                        string13 = `${string13} and Miscellania`;
                    };
                    int45 = script7235(`${string13}.`, string3, int2, int3, int4, int45);
                    break;
                }
                case 39812:
                case 44559: {
                    string13 = "Provides unlimited teleports to the Varrock Grand Exchange";
                    if ((varplayer_2236 >= 100)) {
                        if ((varbitplayer_13266 >= 5)) {
                            string13 = `${string13}, Miscellania`;
                        } else {
                            string13 = `${string13} and Miscellania`;
                        };
                    };
                    if ((varbitplayer_13266 >= 5)) {
                        string13 = `${string13} and Keldagrim`;
                    };
                    int45 = script7235(`${string13}.`, string3, int2, int3, int4, int45);
                    break;
                }
                case 39814:
                case 44560: {
                    string13 = "Provides unlimited teleports to the Varrock Grand Exchange";
                    if ((varplayer_2236 >= 100)) {
                        string13 = `${string13}, Miscellania`;
                    };
                    if ((varbitplayer_13266 >= 5)) {
                        string13 = `${string13}, Keldagrim`;
                    };
                    string13 = `${string13} and the Tree Gnome Stronghold.`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 59216: {
                    if ((varbitplayer_58116 < 1)) {
                        string13 = `Damage remaining: ${TOSTRING_LOCALISED(10000, 1)}`;
                    } else {
                        string13 = `Damage remaining: ${TOSTRING_LOCALISED(varbitplayer_58116, 1)}`;
                    };
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 59218: {
                    string13 = `Damage remaining: ${TOSTRING_LOCALISED(varbitplayer_58117, 1)}`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 59221: {
                    string13 = `Charges remaining: ${TOSTRING_LOCALISED(50, 1)}`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 59226: {
                    string13 = `Charges remaining: ${TOSTRING_LOCALISED(10, 1)}`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 59233: {
                    string13 = `Charges remaining: ${TOSTRING_LOCALISED(250, 1)}`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 59238: {
                    string13 = `Charges remaining: ${TOSTRING_LOCALISED(10, 1)}`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 53754: {
                    string13 = "A box that can be activated once a day, allowing you to deposit items from your backpack to your bank for one hour.";
                    if ((varbitplayer_51871 > 0)) {
                        string13 = `${string13}<br>Time remaining: ${inttostring(MAX(1, (varbitplayer_51871 / 4)), 10)} ${script4583(MAX(1, (varbitplayer_51871 / 4)), "minute", "minutes")}`;
                    } else if ((varbitplayer_51808 == 1)) {
                        string13 = `${string13}<br>You can activate this again tomorrow.`;
                    };
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 56169:
                case 64841: {
                    int45 = script7235(`Progress: ${inttostring(varbitplayer_54795, 10)} / ${inttostring(10, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 56552: {
                    int45 = script7235(`Progress: ${inttostring(varbitplayer_55172, 10)} / ${inttostring(50, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 56630: {
                    int45 = script7235(`Charges: ${inttostring(varbitplayer_55320, 10)}`, string3, int2, int3, int4, int45);
                    break;
                }
                case 57517: {
                    int43 = 2500;
                    if ((varplayer_11842 == 1)) {
                        int43 = 3000;
                    };
                    int44 = ((INV_TOTAL(93 as inv, 57517 as obj) + INV_TOTAL(530 as inv, 57517 as obj)) * int43);
                    int45 = script7235(`- Striking the Gate of Elidinis cleanses <col=00FFFF>${TOSTRING_LOCALISED(int43, 1)}</col> from her corruption<br>- Striking during <col=ffffff>Icthlarin's aid</col> will use all shards at once, increasing the corruption cleansed by <col=ffffff>5-25%</col>, as well as reducing <col=ffffff>Corruption</col> by <col=ffffff>${inttostring(2, 10)}</col> per piece.<br>- Pieces held cleanse a total of <col=00FFFF>${TOSTRING_LOCALISED(int44, 1)}</col>.`, string3, int2, int3, int4, int45);
                    int45 = script7235(`- With Icthlarin's Aid speed 4: <col=00FFFF>${TOSTRING_LOCALISED(SCALE(int44, 100, (100 + 5)), 1)}</col>.`, string3, int2, int3, int4, int45);
                    int45 = script7235(`- With Icthlarin's Aid speed 3: <col=00FFFF>${TOSTRING_LOCALISED(SCALE(int44, 100, (100 + 10)), 1)}</col>.`, string3, int2, int3, int4, int45);
                    int45 = script7235(`- With Icthlarin's Aid speed 2: <col=00FFFF>${TOSTRING_LOCALISED(SCALE(int44, 100, (100 + 15)), 1)}</col>.`, string3, int2, int3, int4, int45);
                    int45 = script7235(`- With Icthlarin's Aid speed 1: <col=00FFFF>${TOSTRING_LOCALISED(SCALE(int44, 100, (100 + 25)), 1)}</col>.`, string3, int2, int3, int4, int45);
                    break;
                }
                case 58256: {
                    switch (varbitplayer_56949) {
                        case 0: {
                            string13 = "not attuned";
                            break;
                        }
                        case 1: {
                            string13 = "attuned to attract nests with seeds";
                            break;
                        }
                        case 2: {
                            string13 = "attuned to attract nests with rings";
                            break;
                        }
                        case 3: {
                            string13 = "attuned to attract nests with eggs";
                            break;
                        }
                    };
                    int45 = script7235(`Your bird whistle is ${string13}.`, string3, int2, int3, int4, int45);
                    break;
                }
                case 58324: {
                    if ((varbitplayer_57039 < 200)) {
                        int45 = script7235(`Elite profane scabarites killed: ${inttostring(varbitplayer_57039, 10)} / ${inttostring(200, 10)}`, string3, int2, int3, int4, int45);
                    };
                    break;
                }
                case 59952: {
                    string13 = `Loot Stored: ${TOSTRING_LOCALISED(varbitplayer_60144, 1)}`;
                    int45 = script7235(string13, string3, int2, int3, int4, int45);
                    break;
                }
                case 63583: {
                    stack(int0);
                    stack(varclient_5121);
                    stack(varclient_5122);
                    stack(int2);
                    stack(int3);
                    stack(int4);
                    stack(int45);
                    stack(string3);
                    script21105();
                    int45 = [];
                    break;
                }
                case 63589: {
                    if ((varplayer_13505 != -1)) {
                        int45 = script7235(`Transmuting: ${OC_NAME(varplayer_13505)}`, string3, int2, int3, int4, int45);
                    } else {
                        int45 = script7235("Transmuting: Nothing", string3, int2, int3, int4, int45);
                    };
                    break;
                }
                default: {
                    switch (OC_CATEGORY(int0)) {
                        case 5383: {
                            if ((script19680() == 1)) {
                                int45 = script7235("Collect all 6 and combine them to unlock the ability to recolour each colour zone.", string3, int2, int3, int4, int45);
                                if ((varbitplayer_54893 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter scarf 1: ${string4}Santa's Lodge`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54894 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter scarf 2: ${string4}Santa's Lodge`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54895 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter scarf 3: ${string4}Holly's Christmas Spirit Shop`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54896 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter scarf 4: ${string4}Holly's Christmas Spirit Shop`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54897 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter scarf 5: ${string4}A Christmas Reunion quest`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54898 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter scarf 6: ${string4}It's Snow Bother quest`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 5382: {
                            if ((script19680() == 1)) {
                                int45 = script7235("Collect all 6 and combine them to unlock the ability to recolour each colour zone.", string3, int2, int3, int4, int45);
                                if ((varbitplayer_54899 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter hat 1: ${string4}Santa's Lodge`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54900 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter hat 2: ${string4}Santa's Lodge`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54901 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter hat 3: ${string4}Holly's Christmas Spirit Shop`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54902 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter hat 4: ${string4}Holly's Christmas Spirit Shop`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54903 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter hat 5: ${string4}A Christmas Reunion quest`, string3, int2, int3, int4, int45);
                                if ((varbitplayer_54904 == 1)) {
                                    string4 = "<col=FF00>";
                                } else {
                                    string4 = "<col=777777>";
                                };
                                int45 = script7235(`Winter hat 6: ${string4}It's Snow Bother quest`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 4222: {
                            switch (int0) {
                                case 5509: {
                                    int35 = 3;
                                    int11 = 0;
                                    int26 = 0;
                                    break;
                                }
                                case 5510:
                                case 5511: {
                                    int35 = script1569();
                                    int11 = varplayer_3217;
                                    int26 = 800;
                                    break;
                                }
                                case 5512:
                                case 5513: {
                                    int35 = script1764();
                                    int11 = varplayer_3218;
                                    int26 = 1000;
                                    break;
                                }
                                case 5514:
                                case 5515: {
                                    int35 = script2258();
                                    int11 = varplayer_3219;
                                    int26 = 1200;
                                    break;
                                }
                                case 58451: {
                                    int35 = script8755(58451);
                                    break;
                                }
                                case 24205:
                                case 24204: {
                                    int35 = -1;
                                    break;
                                }
                            };
                            if ((int35 != -1)) {
                                if ((int35 > 0)) {
                                    int45 = script7235(`Capacity: ${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                    if ((int26 > 0)) {
                                        int11 = SCALE((int26 - int11), int26, 100);
                                        if ((script14608(2896) == 1)) {
                                            int45 = script7235("Durability: <col=00ff00>100% - Relic active</col>", string3, int2, int3, int4, int45);
                                        } else {
                                            int45 = script7235(`Durability: ${script4229(int11, 20, 80, string3)}${inttostring(int11, 10)}%`, string3, int2, int3, int4, int45);
                                        };
                                    };
                                } else if ((int35 > 0)) {
                                    int45 = script7235(`Capacity: ${inttostring(int35, 10)}`, string3, int2, int3, int4, int45);
                                };
                            };
                            int11 = 0;
                            break;
                        }
                        case 4058: {
                            int18 = enum_getvalue(33, 0, 11952, int0);
                            int45 = script7235(`Charges remaining: ${TOSTRING_LOCALISED(int18, 1)}/${TOSTRING_LOCALISED(int18, 1)}`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 2804: {
                            int18 = item_getparam(int0, 3109);
                            [int11, int13, int15] = script4705(int18);
                            int45 = script7235(`${script5729(int11, int13, int15, 0, 0)} remaining`, string3, int2, int3, int4, int45);
                            break;
                        }
                        case 4452: {
                            if ((item_getparam(int0, 7804) == 1)) {
                                int45 = script7235(`0/${inttostring(item_getparam(item_getparam(int0, 7807), 2665), 10)} rivets applied.`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        case 3573: {
                            int45 = script7235(script10081(int0), string3, int2, int3, int4, int45);
                            break;
                        }
                        case 3787:
                        case 3789:
                        case 3788:
                        case 3790:
                        case 3791:
                        case 3792: {
                            int45 = script7235(script519(OC_CATEGORY(int0)), string3, int2, int3, int4, int45);
                            break;
                        }
                        case 35: {
                            if ((OC_WEARPOS(int0) == -1)) {
                                string13 = inttostring(enum_getvalue(33, 0, 6560, int0), 10);
                                if (((item_getparam(int0, 485) == 1265) || (item_getparam(int0, 485) == 1300))) {
                                    if ((STAT_BASE(8 as stat) >= struct_getparam(28972, 2212))) {
                                        string13 = inttostring((enum_getvalue(33, 0, 6560, int0) + 2), 10);
                                    };
                                };
                                int45 = script7235(`Cutting power: Tier ${string13}`, string3, int2, int3, int4, int45);
                            };
                            break;
                        }
                        default: {
                            if ((item_getparam(int0, 3203) == 39402)) {
                                int18 = (3 + script3862());
                                switch (int0) {
                                    case 42111:
                                    case 42112:
                                    case 42113:
                                    case 42114: {
                                        int19 = (5 - script3862());
                                        if ((script20152() == 0)) {
                                            int45 = script7235(`Charges available: ${inttostring(varbitplayer_39468, 10)}/${inttostring(int18, 10)}`, string1, int2, int3, int4, int45);
                                            int45 = script7235(`Next charge progress: ${inttostring(varbitplayer_39465, 10)}/${inttostring(int19, 10)}`, string1, int2, int3, int4, int45);
                                        } else {
                                            int45 = script7235("Charges available: Unlimited!", string1, int2, int3, int4, int45);
                                        };
                                        break;
                                    }
                                    case 42119:
                                    case 42120:
                                    case 42121:
                                    case 42122: {
                                        int19 = (5 - script3862());
                                        if ((script20152() == 0)) {
                                            int45 = script7235(`Charges available: ${inttostring(varbitplayer_39469, 10)}/${inttostring(int18, 10)}`, string1, int2, int3, int4, int45);
                                            int45 = script7235(`Next charge progress: ${inttostring(varbitplayer_39466, 10)}/${inttostring(int19, 10)}`, string1, int2, int3, int4, int45);
                                        } else {
                                            int45 = script7235("Charges available: Unlimited!", string1, int2, int3, int4, int45);
                                        };
                                        break;
                                    }
                                    case 42107:
                                    case 42108:
                                    case 42109:
                                    case 42110: {
                                        int19 = (2 - script3862());
                                        if ((script20152() == 0)) {
                                            int45 = script7235(`Charges available: ${inttostring(varbitplayer_39470, 10)}/${inttostring(int18, 10)}`, string1, int2, int3, int4, int45);
                                            int45 = script7235(`Next charge progress: ${inttostring(varbitplayer_39467, 10)}/${inttostring(int19, 10)}`, string1, int2, int3, int4, int45);
                                        } else {
                                            int45 = script7235("Charges available: Unlimited!", string1, int2, int3, int4, int45);
                                        };
                                        break;
                                    }
                                };
                            };
                            break;
                        }
                    };
                    break;
                }
            };
        };
    };
    switch (int0) {
        case 59358: {
            if ((item_getparam(int0, 8928) != -1)) {
                int45 = script7235(`Passive: ${struct_getparam(item_getparam(int0, 8928), 2794)}<br>${script17663(int0)}`, string3, int2, int3, int4, int45);
            };
            break;
        }
    };
    if (((OC_WEARPOS(int0) != -1) && (strcmp(varclient_4645, "") != 0))) {
        string7 = "<col=00ff00>";
        int45 = script7235(varclient_4645, string7, int2, int3, int4, int45);
    };
    if ((OC_WEARPOS(int0) != -1)) {
        script1919(int47, int45, int48, int46, int3, int4);
        int45 = [];
    };
    int47 = int45;
    if ((OC_WEARPOS(int0) != -1)) {
        stack(int2);
        stack(int3);
        stack(int4);
        stack(int46);
        script1918(int45);
        [int45, int48] = [];
    };
    if (((item_getparam(int0, 8695) == 1) && (OC_HASVAROBJ(int0) == 1))) {
        int18 = INV_GETVAR(varclient_5121, varclient_5122, 51776);
        int17 = INV_GETVAR(varclient_5121, varclient_5122, 51777);
        if (((int18 == 1) || (int17 != 1))) {
            int30 = 1;
            int45 = script7235("<col=ff0000>May no longer be traded.", string3, int2, int3, int4, int45);
        } else if ((script12477() <= item_getparam(int0, 8697))) {
            int30 = 0;
            int45 = script7235("<col=ff0000>May only be traded once.", string3, int2, int3, int4, int45);
        };
    };
    if (((int30 == 0) && (item_getparam(int0, 8697) != -1))) {
        int18 = item_getparam(int0, 8697);
        if ((script12477() <= int18)) {
            string13 = script3381(int18);
            int45 = script7235(`<col=ff0000>May only be traded until ${string13}.`, string3, int2, int3, int4, int45);
        } else {
            int30 = 1;
            int45 = script7235("<col=ff0000>May no longer be traded.", string3, int2, int3, int4, int45);
        };
    };
    if ((((int30 == 0) && (item_getparam(int0, 8696) == 1)) && (script16823() == 1))) {
        int45 = script7235("<col=ff0000>May only be traded outside of Fresh Start Worlds.", string3, int2, int3, int4, int45);
    };
    if (((OC_WEARPOS(int0) == -1) && (strcmp(item_getparam(int0, 3200), "") != 0))) {
        string10 = script8240(-1, int0);
        if ((script4148() == 1)) {
            if ((strcmp(item_getparam(int0, 8572), "") != 0)) {
                int45 = script7235(`${string10}${item_getparam(int0, 8572)}`, string3, int2, int3, int4, int45);
            } else {
                int45 = script7235(`${string10}${item_getparam(int0, 3200)}`, string3, int2, int3, int4, int45);
            };
        } else {
            int45 = script7235(`${string10}${item_getparam(int0, 3200)}`, string3, int2, int3, int4, int45);
        };
    };
    if ((item_getparam(int0, 8839) != 0)) {
        int45 = script7235(`Time until expiry: <col=00ffff>${script3354(item_getparam(int0, 8839), 1, "Expired!")} `, string3, int2, int3, int4, int45);
    };
    if (((OC_WEARPOS(int0) == -1) && (int6 == 819))) {
        if ((STRING_LENGTH(item_getparam(int0, 4085)) > 0)) {
            int45 = script7235(item_getparam(int0, 4085), string3, int2, int3, int4, int45);
        };
        if ((STRING_LENGTH(item_getparam(int0, 2231)) > 0)) {
            int45 = script7235(item_getparam(int0, 2231), string3, int2, int3, int4, int45);
        };
    };
    if (((OC_WEARPOS(int0) == -1) && (strcmp(varclient_4645, "") != 0))) {
        string7 = "<col=00ff00>";
        int45 = script7235(varclient_4645, string7, int2, int3, int4, int45);
    };
    if (((int5 != -1) && (int5 != int0))) {
        if (((int0 != -1) && (OC_WEARPOS(int0) == -1))) {
            int45 = script7235(" ", string1, int2, int3, int4, int45);
        };
        if ((OC_WEARPOS(int0) != -1)) {
            stack(int5);
            int45 = script10761(int6, int1, int2, int3, int4, 0, int45);
        } else {
            stack(int5);
            int45 = script10761(int6, int1, int2, int3, int4, 1, int45);
        };
    };
    if ((OC_WEARPOS(int0) != -1)) {
        script1919(int47, int45, int48, int46, int3, int4);
        int45 = [];
    };
    if ((((OC_WEARPOS(int0) == -1) && (item_getparam(int0, 3824) == 1)) && (STRING_LENGTH(OC_DESC(int0)) > 0))) {
        int45 = script7235(OC_DESC(int0), string3, int2, int3, int4, int45);
    };
    if (((((int3 == 96797604) && (int4 == 96797607)) && (int46 > 0)) && (int45 == int46))) {
        int45 = (int45 - 1);
        if ((CC_FIND(IF_GETPARENTLAYER(int4), (IF_GETNEXTSUBID(IF_GETPARENTLAYER(int4)) - 1)) == 1)) {
            CC_DELETE();
        };
    };
    return int45;
}