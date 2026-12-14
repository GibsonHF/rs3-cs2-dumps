//
function script13845(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number): void {
    var int6 = -1;
    var int7 = -1;
    var int8 = -1;
    var int9 = 0;
    var int10 = 32;
    var int11 = -1;
    var int12 = 0;
    var int13 = 0;
    var int14 = -1;
    var int15 = 0;
    var int16 = -1;
    var int17 = -1;
    var int18 = -1;
    var int19 = 0;
    var int20 = script14441();
    var int21 = -1;
    var string0 = "";
    var string1 = "";
    var int22 = script6431();
    while ((int4 <= int5)) {
        int6 = enum_getvalue(0, 0, int2, int4);
        int7 = int6;
        int8 = script13857(int6);
        stack(int6);
        script21716();
        int14 = [];
        int15 = script13856(int6);
        int9 = script13859(int6, int15, int8, int3);
        int17 = script13415(int8);
        if ((int17 != -1)) {
            int18 = struct_getparam(int17, 5146);
        };
        if ((varbitplayer_22875 == 0)) {
            int10 = 24;
        } else if ((varbitplayer_22875 == 1)) {
            int10 = 22;
        } else if (((varbitplayer_22875 == 2) && (int22 == 1))) {
            int10 = 50;
        };
        if ((int15 == 0)) {
            int16 = script10405(int6);
            if (((varbitplayer_27169 == 1) && (int14 == int6))) {
                stack(int14);
                script21720();
                int7 = [];
                int16 = script10405(int7);
            };
            if ((int3 != 3)) {
                if ((varbitplayer_22875 == 0)) {
                    int13 = script8314(int6);
                    if (((int13 == -1) || (int13 != int6))) {
                        int12 = 1;
                    } else {
                        int12 = 0;
                    };
                } else {
                    int12 = 1;
                };
            } else {
                int12 = 1;
            };
        } else {
            int16 = int17;
            int12 = script8285(int8);
        };
        int21 = -1;
        if ((int15 == 0)) {
            stack(int6);
            script21723();
            int21 = [];
        };
        string0 = struct_getparam(int16, 3493);
        if (((varbitplayer_27169 == 1) && (strcmp(struct_getparam(int16, 4471), "") != 0))) {
            string0 = struct_getparam(int16, 4471);
        };
        if ((int22 == 0)) {
            if ((CC_FIND(int0, int4) == 1)) {
                int19 = CC_GETHEIGHT();
                script723(int0, int18, int9, int4);
                if (((int6 == 139) && (int3 == 0))) {
                    CC_SETSIZE(int19, int19, 0, 0);
                    script11628(int18, int9, int4, int4, 0, 32, int19);
                };
            } else {
                script11625(int0, -1, int18, 0, 0, int4, int9);
            };
        } else {
            if ((CC_FIND(int0, int4) == 1)) {
                CC_SETSIZE(50, 50, 0, 0);
            } else {
                CC_CREATE(int0, 5, IF_GETNEXTSUBID(int0));
                CC_SETSIZE(50, 50, 0, 0);
            };
            if ((strcmp(struct_getparam(int16, 8095), "") != 0)) {
                string0 = struct_getparam(int16, 8095);
            };
        };
        if (((varplayer_12314 > 0) && (int16 == 37398))) {
            string0 = script20128();
        };
        if ((int6 == 139)) {
            string0 = "Events";
            if (((int20 != -1) && (strcmp(struct_getparam(int20, 3493), "") != 0))) {
                string0 = struct_getparam(int20, 3493);
            };
        };
        string1 = string0;
        if (((int6 == 134) || (int6 == 140))) {
            string1 = strconcat(string0, " - Full Window");
        };
        if ((CC_FIND(int0, int4) == 1)) {
            cc_setparam(3536, int6);
            if ((varbitplayer_27169 == 1)) {
                if ((int14 == int6)) {
                    if (((((int3 == 0) || (int3 == 1)) || (int3 == 2)) || (int3 == 4))) {
                        CC_SETOPBASE("");
                    } else {
                        CC_SETOPBASE(string0);
                    };
                } else {
                    CC_SETOPBASE(string0);
                };
            } else {
                CC_SETOPBASE(string0);
            };
            CC_SETONMOUSEREPEAT(callback(script8799, string1, -2147483645, -2147483643));
            switch (int3) {
                case 0:
                case 1:
                case 2:
                case 4: {
                    CC_SETNOCLICKTHROUGH(true);
                    if ((int15 == 0)) {
                        if ((int3 == 2)) {
                            if ((int6 == 47)) {
                                CC_SETONOP(callback(script5587, 8));
                            } else if ((varbitplayer_27169 == 1)) {
                                if ((int14 == int6)) {
                                    stack(21706);
                                    stack(int14);
                                    stack(-2147483644);
                                    CC_SETONOP("ii");
                                } else {
                                    CC_SETONOP(callback(script8146, int6));
                                };
                            } else {
                                CC_SETONOP(callback(script8146, int6));
                            };
                        } else if ((varbitplayer_27169 == 1)) {
                            if ((int14 == int6)) {
                                stack(21706);
                                stack(int14);
                                stack(-2147483644);
                                CC_SETONOP("ii");
                            } else {
                                CC_SETONOP(callback(script8146, int6));
                            };
                        } else {
                            CC_SETONOP(callback(script8146, int6));
                        };
                        if (((int6 == 17) || (int9 == 1))) {
                            if ((varbitplayer_27169 == 1)) {
                                if ((int14 == int6)) {
                                    CC_SETOP(1, strconcat("Open ", string0));
                                } else {
                                    CC_SETOP(1, "Open");
                                };
                            } else {
                                CC_SETOP(1, "Open");
                            };
                        } else if ((varbitplayer_36885 == 1)) {
                            if ((int22 == 0)) {
                                if ((varbitplayer_27169 == 1)) {
                                    if ((int14 == int6)) {
                                        CC_SETOP(1, strconcat("Open ", string0));
                                    } else {
                                        CC_SETOP(1, "Open");
                                    };
                                } else {
                                    CC_SETOP(1, "Open");
                                };
                            } else if ((varbitplayer_27169 == 1)) {
                                if ((int14 == int6)) {
                                    CC_SETOP(1, strconcat("Close ", string0));
                                } else {
                                    CC_SETOP(1, "Close");
                                };
                            } else {
                                CC_SETOP(1, "Close");
                            };
                        } else if ((varbitplayer_27169 == 1)) {
                            if ((int14 == int6)) {
                                CC_SETOP(1, strconcat("Close ", string0));
                            } else {
                                CC_SETOP(1, "Close");
                            };
                        } else {
                            CC_SETOP(1, "Close");
                        };
                        if ((varbitplayer_27169 == 1)) {
                            if ((int14 == int6)) {
                                stack(int14);
                                script21707();
                            } else {
                                CC_SETOP(2, "");
                                CC_SETOP(3, "");
                                CC_SETOP(4, "");
                                CC_SETOP(5, "");
                            };
                            CC_SETMOUSEOVERCURSOR(36);
                        } else {
                            CC_SETMOUSEOVERCURSOR(194);
                            if (((((int21 != -1) && (varbitplayer_38842 == 0)) && (int3 != 2)) && (int3 != 1))) {
                                stack(21724);
                                stack(-2147483645);
                                stack(-2147483643);
                                stack(int21);
                                stack(int3);
                                stack(string0);
                                CC_SETONMOUSEREPEAT("iiiis");
                            };
                        };
                    } else {
                        if ((varbitplayer_27169 == 1)) {
                            if ((int14 == int6)) {
                                stack(21706);
                                stack(int14);
                                stack(-2147483644);
                                CC_SETONOP("ii");
                            } else {
                                CC_SETONOP(callback(script8146, int6));
                            };
                        } else {
                            CC_SETONOP(callback(script8146, int6));
                        };
                        if ((int9 == 1)) {
                            CC_SETOP(1, "Open");
                        } else {
                            CC_SETOP(1, "Close");
                        };
                        if ((((((int6 != 139) && (varbitplayer_38842 == 0)) && (varbitplayer_27169 == 0)) && (int3 != 2)) && (int3 != 1))) {
                            CC_SETONMOUSEREPEAT(callback(script15978, -2147483645, -2147483643, int17, int3, string1));
                        };
                    };
                    break;
                }
                case 3: {
                    CC_SETONOP(callback(script2396, int6, -2147483645, -2147483643));
                    if ((CC_FIND[1](int1, int4) == 1)) {
                        CC_SETONDRAGCOMPLETE[1](callback(script2395, int6, -2147483645, -2147483643, -2147483642));
                        CC_SETMOUSEOVERCURSOR[1](194);
                        CC_SETDRAGGABLE[1](comp(567, 7), -1);  // toplevel_v2_ribbon_select:showing_list
                        if ((script13749() == 0)) {
                            CC_SETDRAGDEADZONE[1](5);
                            CC_SETDRAGDEADTIME[1](5);
                        } else {
                            CC_SETDRAGDEADZONE[1](20);
                            CC_SETDRAGDEADTIME[1](5);
                        };
                        CC_SETDRAGRENDERBEHAVIOUR[1](2);
                    };
                    int11 = script2385(int6, 1);
                    if ((int11 == -1)) {
                        CC_SETOP(1, "Add");
                    } else {
                        CC_SETOP(1, "Remove");
                    };
                    break;
                }
            };
        };
        if ((CC_FIND(int1, int4) == 0)) {
            CC_CREATE(int1, 5, int4);
        };
        if ((CC_FIND(int1, int4) == 1)) {
            CC_SETSIZE(int10, int10, 0, 0);
            CC_SETGRAPHIC(script13858(int16, int12, 0, int9, 0));
            if ((int9 == 1)) {
                CC_SETTRANS(0);
            } else {
                CC_SETTRANS(0);
            };
            if ((int6 == 139)) {
                CC_SETGRAPHIC(script8582(27841));
                CC_SETTRANS(0);
                if ((int3 == 0)) {
                    if ((int19 > 32)) {
                        int10 = MIN(48, int19);
                    };
                    CC_SETSIZE(int10, int10, 0, 0);
                };
            };
            if (((int16 == 21186) && (script3609() != -1))) {
                CC_SETONVARTRANSMIT(callback(script13833, 93782016, 93782025, 9062, 9078, 9080, 9081, 9082, 5));
            };
        };
        if ((((int6 == 139) && (int3 == 0)) && (CC_FIND(int0, int4) == 1))) {
            if ((int19 > 32)) {
                stack(int4);
                stack(1);
                script21729();
            } else {
                stack(int4);
                stack(0);
                script21729();
            };
        };
        var int4 = (int4 + 1);
    };
    return;
}