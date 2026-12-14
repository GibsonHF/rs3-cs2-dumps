//
function script20642(int0: number, int1: number): number {
    var int4 = dbrow_findnext();
    var int5 = 0;
    var int6 = 0;
    var string0 = "";
    var int7 = -1;
    var int8 = -1;
    var int9 = -1;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var string1 = "";
    var string2 = "";
    var string3 = "";
    var int15 = 1;
    var int16 = -1;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    var int21 = 1;
    var int22 = -1;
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
    while ((int4 != -1)) {
        int9 = -1;
        if ((DB_GETFIELDCOUNT(int4, 1425504) > 0)) {
            int9 = dbrow_getfield(int4, 1425504, 0);
        };
        int10 = dbrow_getfield(int4, 1425520, 0);
        int8 = -1;
        if ((DB_GETFIELDCOUNT(int4, 1425568) > 0)) {
            int8 = dbrow_getfield(int4, 1425568, 0);
        };
        stack(int9);
        int19 = script20846(int10, 0);
        [int15, int16] = script20469(int9, int4, int10, 0);
        switch (int1) {
            case 1: {
                if ((int19 == 0)) {
                    int15 = 0;
                    int16 = 2;
                };
                break;
            }
            case 2: {
                if (((int19 == 1) || (varclient_8472 == true))) {
                    int15 = 0;
                    int16 = 2;
                };
                break;
            }
            case 0: {
                if (((varclient_8472 == true) && (int19 == 0))) {
                    int15 = 0;
                    int16 = 2;
                };
                break;
            }
        };
        if ((int2 == 0)) {
            if ((((int15 == 1) || (int16 == 1)) || (int16 == 3))) {
                int22 = dbrow_getfield(int4, 1425424, 0);
                switch (int22) {
                    case 2: {
                        int23 = (int23 + 1);
                        if ((int23 > 35)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 3: {
                        int24 = (int24 + 1);
                        if ((int24 > 35)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 4: {
                        int25 = (int25 + 1);
                        if ((int25 > 40)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 5: {
                        int26 = (int26 + 1);
                        if ((int26 > 20)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 6: {
                        int27 = (int27 + 1);
                        if ((int27 > 45)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 7: {
                        int28 = (int28 + 1);
                        if ((int28 > 15)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 8: {
                        int29 = (int29 + 1);
                        if ((int29 > 19)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 9: {
                        int30 = (int30 + 1);
                        if ((int30 > 10)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    case 10: {
                        int31 = (int31 + 1);
                        if ((int31 > 6)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                    default: {
                        int32 = (int32 + 1);
                        if ((int32 > 50)) {
                            int15 = 0;
                            int16 = 4;
                        };
                        break;
                    }
                };
                var int3 = (int3 + 1);
                if ((int3 > 225)) {
                    return int5;
                };
            };
        };
        if ((int15 == 1)) {
            if ((int17 == 0)) {
                int6 = dbrow_getfield(int4, 1425408, 0);
                string0 = dbrow_getfield(int4, 1425456, 0);
                int7 = script20474(int4);
                if ((CC_FIND(comp(1498, 2), int0) == 1)) {  // marketplace_store:items_holder
                    script15937(UI_GETCATEGORY(IF_GETNEXTSUBID(comp(1498, 2))), UI_GETDYNID(IF_GETNEXTSUBID(comp(1498, 2))), 0, 0, 1, 0, 176, 176, 0, 0);  // marketplace_store:items_holder
                };
                if ((((int15 == 1) || (int16 == 3)) || (int16 == 1))) {
                    CC_SETOP(1, "Preview");
                    CC_SETONOP(callback(script20643, int6));
                    int21 = 1;
                } else {
                    int21 = 0;
                };
                int18 = script8583(int9);
                stack(int9);
                [int11, int12, int13, int14] = script20844(int10, 0);
                if ((int11 == 0)) {
                    if ((int10 != 1)) {
                        int17 = 1;
                    } else {
                        int17 = 0;
                    };
                } else {
                    int17 = 0;
                };
                string1 = script20466(int11, int8, int10);
                int20 = dbrow_getfield(int4, 1425728, 0);
                string2 = "";
                if ((int17 == 0)) {
                    if ((int19 == 1)) {
                        string3 = `-${TOSTRING_LOCALISED(int14, 1)}%`;
                        string2 = script20845(int11, int13, int10);
                    } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                        string3 = dbrow_getfield(int4, 1425680, 0);
                    } else {
                        string3 = "";
                    };
                } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                    string3 = dbrow_getfield(int4, 1425680, 0);
                } else {
                    string3 = "";
                };
                if ((int15 == 0)) {
                    if ((int16 == 1)) {
                        int33 = 1;
                    } else {
                        int33 = 0;
                    };
                } else {
                    int33 = 0;
                };
                stack(98172930);
                script20616(string0, int7, string1, int10, string3, int19, 6, 6, 1, 1, int21, int17, script20658(int9), int18, string2, int20, int33);
                int5 = (int5 + 1);
            } else if (((int17 == 1) && (dbrow_getfield(int4, 1425792, 0) == 0))) {
                int6 = dbrow_getfield(int4, 1425408, 0);
                string0 = dbrow_getfield(int4, 1425456, 0);
                int7 = script20474(int4);
                if ((CC_FIND(comp(1498, 2), int0) == 1)) {  // marketplace_store:items_holder
                    script15937(UI_GETCATEGORY(IF_GETNEXTSUBID(comp(1498, 2))), UI_GETDYNID(IF_GETNEXTSUBID(comp(1498, 2))), 0, 0, 1, 0, 176, 176, 0, 0);  // marketplace_store:items_holder
                };
                if ((((int15 == 1) || (int16 == 3)) || (int16 == 1))) {
                    CC_SETOP(1, "Preview");
                    CC_SETONOP(callback(script20643, int6));
                    int21 = 1;
                } else {
                    int21 = 0;
                };
                int18 = script8583(int9);
                stack(int9);
                [int11, int12, int13, int14] = script20844(int10, 0);
                if ((int11 == 0)) {
                    if ((int10 != 1)) {
                        int17 = 1;
                    } else {
                        int17 = 0;
                    };
                } else {
                    int17 = 0;
                };
                string1 = script20466(int11, int8, int10);
                int20 = dbrow_getfield(int4, 1425728, 0);
                string2 = "";
                if ((int17 == 0)) {
                    if ((int19 == 1)) {
                        string3 = `-${TOSTRING_LOCALISED(int14, 1)}%`;
                        string2 = script20845(int11, int13, int10);
                    } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                        string3 = dbrow_getfield(int4, 1425680, 0);
                    } else {
                        string3 = "";
                    };
                } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                    string3 = dbrow_getfield(int4, 1425680, 0);
                } else {
                    string3 = "";
                };
                if ((int15 == 0)) {
                    if ((int16 == 1)) {
                        int33 = 1;
                    } else {
                        int33 = 0;
                    };
                } else {
                    int33 = 0;
                };
                stack(98172930);
                script20616(string0, int7, string1, int10, string3, int19, 6, 6, 1, 1, int21, int17, script20658(int9), int18, string2, int20, int33);
                int5 = (int5 + 1);
            };
        } else if ((int15 == 0)) {
            if (((int16 == 1) || (int16 == 3))) {
                if ((int17 == 0)) {
                    int6 = dbrow_getfield(int4, 1425408, 0);
                    string0 = dbrow_getfield(int4, 1425456, 0);
                    int7 = script20474(int4);
                    if ((CC_FIND(comp(1498, 2), int0) == 1)) {  // marketplace_store:items_holder
                        script15937(UI_GETCATEGORY(IF_GETNEXTSUBID(comp(1498, 2))), UI_GETDYNID(IF_GETNEXTSUBID(comp(1498, 2))), 0, 0, 1, 0, 176, 176, 0, 0);  // marketplace_store:items_holder
                    };
                    if ((((int15 == 1) || (int16 == 3)) || (int16 == 1))) {
                        CC_SETOP(1, "Preview");
                        CC_SETONOP(callback(script20643, int6));
                        int21 = 1;
                    } else {
                        int21 = 0;
                    };
                    int18 = script8583(int9);
                    stack(int9);
                    [int11, int12, int13, int14] = script20844(int10, 0);
                    if ((int11 == 0)) {
                        if ((int10 != 1)) {
                            int17 = 1;
                        } else {
                            int17 = 0;
                        };
                    } else {
                        int17 = 0;
                    };
                    string1 = script20466(int11, int8, int10);
                    int20 = dbrow_getfield(int4, 1425728, 0);
                    string2 = "";
                    if ((int17 == 0)) {
                        if ((int19 == 1)) {
                            string3 = `-${TOSTRING_LOCALISED(int14, 1)}%`;
                            string2 = script20845(int11, int13, int10);
                        } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                            string3 = dbrow_getfield(int4, 1425680, 0);
                        } else {
                            string3 = "";
                        };
                    } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                        string3 = dbrow_getfield(int4, 1425680, 0);
                    } else {
                        string3 = "";
                    };
                    if ((int15 == 0)) {
                        if ((int16 == 1)) {
                            int33 = 1;
                        } else {
                            int33 = 0;
                        };
                    } else {
                        int33 = 0;
                    };
                    stack(98172930);
                    script20616(string0, int7, string1, int10, string3, int19, 6, 6, 1, 1, int21, int17, script20658(int9), int18, string2, int20, int33);
                    int5 = (int5 + 1);
                } else if (((int17 == 1) && (dbrow_getfield(int4, 1425792, 0) == 0))) {
                    int6 = dbrow_getfield(int4, 1425408, 0);
                    string0 = dbrow_getfield(int4, 1425456, 0);
                    int7 = script20474(int4);
                    if ((CC_FIND(comp(1498, 2), int0) == 1)) {  // marketplace_store:items_holder
                        script15937(UI_GETCATEGORY(IF_GETNEXTSUBID(comp(1498, 2))), UI_GETDYNID(IF_GETNEXTSUBID(comp(1498, 2))), 0, 0, 1, 0, 176, 176, 0, 0);  // marketplace_store:items_holder
                    };
                    if ((((int15 == 1) || (int16 == 3)) || (int16 == 1))) {
                        CC_SETOP(1, "Preview");
                        CC_SETONOP(callback(script20643, int6));
                        int21 = 1;
                    } else {
                        int21 = 0;
                    };
                    int18 = script8583(int9);
                    stack(int9);
                    [int11, int12, int13, int14] = script20844(int10, 0);
                    if ((int11 == 0)) {
                        if ((int10 != 1)) {
                            int17 = 1;
                        } else {
                            int17 = 0;
                        };
                    } else {
                        int17 = 0;
                    };
                    string1 = script20466(int11, int8, int10);
                    int20 = dbrow_getfield(int4, 1425728, 0);
                    string2 = "";
                    if ((int17 == 0)) {
                        if ((int19 == 1)) {
                            string3 = `-${TOSTRING_LOCALISED(int14, 1)}%`;
                            string2 = script20845(int11, int13, int10);
                        } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                            string3 = dbrow_getfield(int4, 1425680, 0);
                        } else {
                            string3 = "";
                        };
                    } else if ((DB_GETFIELDCOUNT(int4, 1425680) > 0)) {
                        string3 = dbrow_getfield(int4, 1425680, 0);
                    } else {
                        string3 = "";
                    };
                    if ((int15 == 0)) {
                        if ((int16 == 1)) {
                            int33 = 1;
                        } else {
                            int33 = 0;
                        };
                    } else {
                        int33 = 0;
                    };
                    stack(98172930);
                    script20616(string0, int7, string1, int10, string3, int19, 6, 6, 1, 1, int21, int17, script20658(int9), int18, string2, int20, int33);
                    int5 = (int5 + 1);
                };
            };
        };
        int4 = dbrow_findnext();
    };
    return int5;
}