//
function script5588(int0: number, int1: number): void {
    if ((((int0 == 137) && (script6431() == 1)) && (script15532(0) == 1))) {
        return;
    };
    var int2 = enum_getvalue(0, 0, 13321 as cs2enum, int0);
    stack(int0);
    script21716();
    var int3 = [];
    var int4 = -1;
    var int5 = 1;
    if ((int2 != -1)) {
        script8792();
        switch (int2) {
            case 9: {
                if ((IF_GETHIDE(comp(1477, 851)) == 1)) {  // toplevel_v2:escape_menu_background
                    script8290(1);
                };
                script8182();
                break;
            }
            case 1: {
                if ((varbitplayer_40127 == 0)) {
                    script20343(int2, int1);
                };
                break;
            }
            case 2: {
                if ((varbitplayer_38842 == 1)) {
                    script20343(int2, int1);
                } else {
                    script8159(5, 0);
                };
                break;
            }
            case 4: {
                if ((int0 == 139)) {
                    if ((script8292(int2, -1) == 1)) {
                        script8290(1);
                    } else {
                        script21292();
                        if (BRANCH_EQUALS(0)) {
                            return;
                        };
                        var int1 = script441(int2);
                        if ((script8284(int2, int1) == 0)) {
                            int1 = script8284(int2, -1);
                        };
                        if ((int1 == -1)) {
                            return;
                        };
                        script20343(int2, int1);
                    };
                } else {
                    script8159(18, 0);
                };
                break;
            }
            case 12: {
                if ((varplayer_12314 <= 0)) {
                    return;
                };
                script20343(int2, int1);
                break;
            }
            default: {
                script20343(int2, int1);
                break;
            }
        };
    } else {
        if ((varbitplayer_38842 == 1)) {
            switch (int0) {
                case 6: {
                    var int0 = varbitclient_52489;
                    break;
                }
                case 34: {
                    int0 = varbitclient_52490;
                    break;
                }
                case 49: {
                    if ((((varbitclient_62744 == 49) || (varbitclient_62744 == 31)) || (varbitclient_62744 == 17))) {
                        int0 = varbitclient_62744;
                    };
                    break;
                }
            };
        };
        if ((varbitplayer_27169 == 1)) {
            if ((int3 != -1)) {
                stack(int3);
                script21713();
                if ((int0 == 31)) {
                    if ((script15532(0) == 1)) {
                        stack(int3);
                        script21715();
                        if (BRANCH_EQUALS(int0)) {
                            stack(int3);
                            script21714();
                        } else {
                            stack(int3);
                            script21714();
                            script10535(int0);
                            script13842(int3);
                        };
                    } else {
                        stack(int3);
                        script21708();
                    };
                } else {
                    stack(int3);
                    script21708();
                };
            } else {
                if ((varbitplayer_27169 == 1)) {
                    int5 = 1;
                    int4 = script10405(int0);
                    if ((((int4 != -1) && (struct_getparam(int4, 9398) == 1)) && (varbitclient_60445 == 1))) {
                        int5 = 0;
                    };
                    if ((int5 == 1)) {
                        script21712();
                    };
                };
                script8159(int0, 0);
            };
        } else {
            if ((varbitplayer_27169 == 1)) {
                int5 = 1;
                int4 = script10405(int0);
                if ((((int4 != -1) && (struct_getparam(int4, 9398) == 1)) && (varbitclient_60445 == 1))) {
                    int5 = 0;
                };
                if ((int5 == 1)) {
                    script21712();
                };
            };
            script8159(int0, 0);
        };
    };
    script17044(93782026);
    return;
}