//
function script2603(int0: number, int1: number, int2: number, int3: number): number {
    var int4 = 0;
    var int5 = ENUM_GETOUTPUTCOUNT(int0);
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = -1 as obj;
    var int14 = 1;
    if ((((((int2 == 2424919) || (int2 == 2424930)) || (int2 == 2424941)) || (int2 == 2424952)) || (int2 == 2424963))) {
        int14 = 0;
    };
    var int15 = 1;
    var int16 = 1;
    var int17 = 1;
    var int18 = 1;
    var int19 = 1;
    var int20 = 0;
    var int21 = 0;
    var int22 = 0;
    var int23 = 1;
    define_array[23](3);
    var int24 = int3;
    pop_array(0, 13987);
    pop_array(1, 13988);
    pop_array(2, 13989);
    define_array[65559](3);
    pop_array[1](0, 15199);
    pop_array[1](1, 15200);
    pop_array[1](2, 15201);
    CC_DELETEALL(int2);
    while ((int6 < int5)) {
        int13 = enum_getvalue(0, 33, int0, int6);
        int16 = 1;
        int17 = 1;
        int18 = 1;
        int19 = 1;
        int20 = 0;
        int22 = 0;
        int24 = int3;
        int23 = 1;
        if ((int13 != -1 as obj)) {
            if ((enum_hasoutput(33, 15093 as cs2enum, int13) == 1)) {
                int22 = 1;
                int21 = script2549(int13);
                if (((int21 <= 0) && (int14 == 1))) {
                    int16 = 0;
                };
            };
            switch (int24) {
                case 3: {
                    if ((int22 == 0)) {
                        int24 = 0;
                    };
                    stack(int13);
                    script21800();
                    if (BRANCH_EQUALS(0)) {
                        int17 = 0;
                    } else {
                        int17 = 1;
                    };
                    break;
                }
                case 4: {
                    if ((item_getparam(int13, 7805) > 0)) {
                        int13 = script2542(int13, varbitplayer_43239);
                    };
                    if ((script7105(int13) == 0)) {
                        int18 = 0;
                    } else {
                        int18 = 1;
                    };
                    if ((script7108(int13) <= 0)) {
                        int19 = 0;
                    } else {
                        int19 = 1;
                    };
                    break;
                }
            };
            if ((varbitplayer_62650 == 1)) {
                if ((int3 == 3)) {
                    if ((int17 == 0)) {
                        int23 = 0;
                    } else if (((int3 == 4) && (int18 == 0))) {
                        int23 = 0;
                    };
                } else if (((int3 == 4) && (int18 == 0))) {
                    int23 = 0;
                };
            };
            if ((int23 == 1)) {
                int12 = (int1 + (int6 * 2));
                int9 = MODULO(int11, 4);
                int10 = (int11 / 4);
                int7 = (((46 + 5) * int9) + 5);
                int8 = (((46 + 5) * int10) + 5);
                CC_CREATE(int2, 5, int12);
                CC_SETPOSITION(int7, int8, 0, 0);
                if ((int3 == 3)) {
                    if ((varplayer_8332 != -1)) {
                        if ((enum_getvalue(33, 74, 2531, int13) == varplayer_8332)) {
                            int20 = 1;
                        } else if ((int3 == 4)) {
                            if (((int13 == varplayer_8333) || (item_getparam(int13, 7806) == varplayer_8333))) {
                                int20 = 1;
                            };
                        };
                    } else if ((int3 == 4)) {
                        if (((int13 == varplayer_8333) || (item_getparam(int13, 7806) == varplayer_8333))) {
                            int20 = 1;
                        };
                    };
                } else if ((int3 == 4)) {
                    if (((int13 == varplayer_8333) || (item_getparam(int13, 7806) == varplayer_8333))) {
                        int20 = 1;
                    };
                };
                if ((int16 == 1)) {
                    if ((int3 == 3)) {
                        if ((int17 == 1)) {
                            if ((int20 == 1)) {
                                CC_SETGRAPHIC(push_array[1](2));
                            } else {
                                CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array[1](1)));
                                CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array[1](0)));
                                CC_SETGRAPHIC(push_array[1](0));
                            };
                        } else if ((int3 == 4)) {
                            if ((int18 == 1)) {
                                if ((int19 == 1)) {
                                    if ((int20 == 1)) {
                                        CC_SETGRAPHIC(push_array[1](2));
                                    } else {
                                        CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array[1](1)));
                                        CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array[1](0)));
                                        CC_SETGRAPHIC(push_array[1](0));
                                    };
                                } else if ((int20 == 1)) {
                                    CC_SETGRAPHIC(push_array(2));
                                } else {
                                    CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                                    CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                                    CC_SETGRAPHIC(push_array(0));
                                };
                            } else if ((int20 == 1)) {
                                CC_SETGRAPHIC(push_array(2));
                            } else {
                                CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                                CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                                CC_SETGRAPHIC(push_array(0));
                            };
                        } else if ((int20 == 1)) {
                            CC_SETGRAPHIC(push_array(2));
                        } else {
                            CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                            CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                            CC_SETGRAPHIC(push_array(0));
                        };
                    } else if ((int3 == 4)) {
                        if ((int18 == 1)) {
                            if ((int19 == 1)) {
                                if ((int20 == 1)) {
                                    CC_SETGRAPHIC(push_array[1](2));
                                } else {
                                    CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array[1](1)));
                                    CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array[1](0)));
                                    CC_SETGRAPHIC(push_array[1](0));
                                };
                            } else if ((int20 == 1)) {
                                CC_SETGRAPHIC(push_array(2));
                            } else {
                                CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                                CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                                CC_SETGRAPHIC(push_array(0));
                            };
                        } else if ((int20 == 1)) {
                            CC_SETGRAPHIC(push_array(2));
                        } else {
                            CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                            CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                            CC_SETGRAPHIC(push_array(0));
                        };
                    } else if ((int20 == 1)) {
                        CC_SETGRAPHIC(push_array(2));
                    } else {
                        CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                        CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                        CC_SETGRAPHIC(push_array(0));
                    };
                } else if ((int3 == 4)) {
                    if ((int18 == 1)) {
                        if ((int19 == 1)) {
                            if ((int20 == 1)) {
                                CC_SETGRAPHIC(push_array[1](2));
                            } else {
                                CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array[1](1)));
                                CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array[1](0)));
                                CC_SETGRAPHIC(push_array[1](0));
                            };
                        } else if ((int20 == 1)) {
                            CC_SETGRAPHIC(push_array(2));
                        } else {
                            CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                            CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                            CC_SETGRAPHIC(push_array(0));
                        };
                    } else if ((int20 == 1)) {
                        CC_SETGRAPHIC(push_array(2));
                    } else {
                        CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                        CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                        CC_SETGRAPHIC(push_array(0));
                    };
                } else if ((int20 == 1)) {
                    CC_SETGRAPHIC(push_array(2));
                } else {
                    CC_SETONMOUSEOVER(callback(script5336, int2, int12, push_array(1)));
                    CC_SETONMOUSELEAVE(callback(script5336, int2, int12, push_array(0)));
                    CC_SETGRAPHIC(push_array(0));
                };
                CC_SETSIZE(46, 46, 0, 0);
                CC_CREATE(int2, 5, (int12 + 1));
                if (((int3 == 3) && (int22 == 1))) {
                    CC_SETOP(2, `Deposit all ${OC_NAME(int13)}`);
                    CC_SETOP(3, `Deposit-X ${OC_NAME(int13)}`);
                    CC_SETOP(4, `Withdraw all ${OC_NAME(int13)}`);
                    CC_SETOP(5, `Withdraw-X ${OC_NAME(int13)}`);
                };
                if ((int22 == 1)) {
                    CC_SETOBJECT_ALWAYSNUM(int13, int21);
                } else if ((int14 == 0)) {
                    if ((item_getparam(int13, 2653) > 1)) {
                        CC_SETOBJECT(int13, script18374(int13));
                    } else {
                        CC_SETOBJECT_NONUM(int13, 1);
                    };
                } else {
                    CC_SETOBJECT_NONUM(int13, 1);
                };
                cc_setparam(7811, int13);
                if ((int3 != 5)) {
                    CC_SETOP(1, `Select ${OC_NAME(int13)}`);
                    CC_SETONOP(callback(script2585, -2147483645, -2147483643, -2147483644, int3));
                };
                CC_SETPOSITION(((int7 + ((46 - 36) / 2)) + 2), (int8 + ((46 - 32) / 2)), 0, 0);
                CC_SETSIZE(36, 32, 0, 0);
                CC_SETONMOUSEREPEAT(callback(script9564, int13, -2147483645, -2147483643));
                int11 = (int11 + 1);
            };
        };
        int6 = (int6 + 1);
    };
    if ((int11 == 0)) {
        return 0;
    };
    int4 = ((int8 + 46) + 5);
    return int4;
}