//
function script20594(): void {
    if ((script20612() == 0)) {
        IF_SETHIDE(false, comp(1494, 31));  // marketplace_featured:carousel_price_text
        script1106();
        script1108();
        return;
    };
    IF_SETHIDE(true, comp(1494, 31));  // marketplace_featured:carousel_price_text
    var int0 = -1;
    var int1 = -1;
    var int2 = -1;
    var int3 = -1;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 97910809;
    var int9 = -1;
    var string0 = "";
    var int10 = -1;
    var int11 = -1;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = -1;
    var int19 = -1;
    var string1 = "null";
    var string2 = "";
    var int20 = 0;
    var int21 = -1;
    var int22 = 0;
    var int23 = -1;
    var int24 = -1;
    var int25 = -1;
    var int26 = 1;
    var int27 = 0;
    var int28 = 0;
    var int29 = 0;
    var int30 = 0;
    var int31 = 0;
    var string3 = "";
    var string4 = "";
    var int32 = 0;
    var int33 = 0;
    var int34 = 1;
    var int35 = 0;
    varclient_8377 = "";
    CC_DELETEALL(comp(1494, 25));  // marketplace_featured:rotator_panel_middle
    CC_DELETEALL(comp(1494, 26));  // marketplace_featured:rotator_panel_right
    CC_DELETEALL(comp(1494, 27));  // marketplace_featured:rotator_button_layer
    CC_DELETEALL(comp(1494, 28));  // marketplace_featured:carousel_standard_frame
    stack(0);
    stack(74);
    stack(9903);
    int0 = (int0 + 1);
    while ((enum_getvalue(int0) != -1)) {
        int1 = enum_getvalue(0, 74, 9903 as cs2enum, int0);
        int28 = dbrow_getfield(int1, 1417472, 0);
        [int26, int27] = script20463(int1);
        int2 = dbrow_getfield(int1, 1417360, 0);
        if ((int2 != -1)) {
            int12 = dbrow_getfield(int2, 1425520, 0);
            int11 = dbrow_getfield(int2, 1425504, 0);
            stack(int11);
            int13 = script20465(int12, 0);
        };
        if ((int28 == 0)) {
            if ((int17 < 4)) {
                if (((int26 == 1) || (int27 == 3))) {
                    if ((script20843(int1) == 1)) {
                        if ((int4 == 0)) {
                            int4 = 1;
                            int8 = 97910809;
                            int17 = (int17 + 1);
                        } else if ((int5 == 0)) {
                            int5 = 1;
                            int8 = 97910810;
                            int17 = (int17 + 1);
                        } else if ((int6 == 0)) {
                            int6 = 1;
                            int8 = 97910811;
                            int17 = (int17 + 1);
                        } else if ((int7 == 0)) {
                            int7 = 1;
                            int8 = comp(1494, 28);  // marketplace_featured:carousel_standard_frame
                            int17 = (int17 + 1);
                            if (((varbitplayer_20806 == 0) && (MAP_MEMBERS() == 1))) {
                                int1 = 17529;
                                int2 = -1;
                                int26 = 1;
                                int27 = -1;
                            };
                        };
                        script15938(int8, UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1);
                        int21 = dbrow_getfield(int1, 1417264, 0);
                        if ((int2 != -1)) {
                            int9 = dbrow_getfield(int2, 1425408, 0);
                            string0 = dbrow_getfield(int2, 1425456, 0);
                            int10 = script20474(int2);
                            stack(int11);
                            [int13, int14, int15, int16] = script20844(int12, 0);
                            int29 = script8583(int11);
                            if ((int13 == 0)) {
                                if ((int12 != 1)) {
                                    int28 = 1;
                                } else {
                                    int28 = 0;
                                };
                            } else {
                                int28 = 0;
                            };
                            if ((DB_GETFIELDCOUNT(int2, 1425568) > 0)) {
                                int3 = dbrow_getfield(int2, 1425568, 0);
                            };
                            string2 = script20466(int13, int3, int12);
                            script10033(UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1, 4128);
                            int33 = dbrow_getfield(int2, 1425728, 0);
                            stack(int11);
                            int32 = script20846(int12, 0);
                            if ((int28 == 0)) {
                                if ((int32 == 1)) {
                                    string3 = `-${TOSTRING_LOCALISED(int16, 1)}%`;
                                    string4 = script20845(int13, int15, int12);
                                } else {
                                    if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                        string3 = dbrow_getfield(int2, 1425680, 0);
                                    } else {
                                        string3 = "";
                                    };
                                    string4 = "";
                                };
                            } else {
                                if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                    string3 = dbrow_getfield(int2, 1425680, 0);
                                } else {
                                    string3 = "";
                                };
                                string4 = "";
                            };
                            if ((((int26 == 1) || (int27 == 3)) || (int27 == 1))) {
                                CC_SETOP(1, "Preview");
                                int34 = 1;
                            } else {
                                CC_SETOP(1, "");
                                int34 = 0;
                            };
                            if ((int26 == 0)) {
                                if ((int27 == 1)) {
                                    int35 = 1;
                                } else {
                                    int35 = 0;
                                };
                            } else {
                                int35 = 0;
                            };
                            stack(int8);
                            script20616(string0, int10, string2, int12, string3, int32, 6, 6, 1, 1, int34, int28, script20658(int11), int29, string4, int33, int35);
                        } else {
                            if ((int21 == -1)) {
                                script12478(`Featured item in position ${inttostring(int0, 10)} has no store item or graphic provided. Defaulting.`);
                                int1 = 17529;
                            };
                            if ((DB_GETFIELDCOUNT(int1, 1417536) > 0)) {
                                string3 = dbrow_getfield(int1, 1417536, 0);
                            } else {
                                string3 = "";
                            };
                            stack(int8);
                            script20617(dbrow_getfield(int1, 1417216, 0), int21, 6, 6, 1, 1, int26, string3);
                            IF_SETOP(1, "Select", int8);
                            IF_SETONOP(callback(script20596, int8, 0), int8);
                        };
                    };
                } else if ((((int27 == 1) && (int28 == 0)) && (script20843(int1) == 1))) {
                    if ((int4 == 0)) {
                        int4 = 1;
                        int8 = 97910809;
                        int17 = (int17 + 1);
                    } else if ((int5 == 0)) {
                        int5 = 1;
                        int8 = 97910810;
                        int17 = (int17 + 1);
                    } else if ((int6 == 0)) {
                        int6 = 1;
                        int8 = 97910811;
                        int17 = (int17 + 1);
                    } else if ((int7 == 0)) {
                        int7 = 1;
                        int8 = comp(1494, 28);  // marketplace_featured:carousel_standard_frame
                        int17 = (int17 + 1);
                        if (((varbitplayer_20806 == 0) && (MAP_MEMBERS() == 1))) {
                            int1 = 17529;
                            int2 = -1;
                            int26 = 1;
                            int27 = -1;
                        };
                    };
                    script15938(int8, UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1);
                    int21 = dbrow_getfield(int1, 1417264, 0);
                    if ((int2 != -1)) {
                        int9 = dbrow_getfield(int2, 1425408, 0);
                        string0 = dbrow_getfield(int2, 1425456, 0);
                        int10 = script20474(int2);
                        stack(int11);
                        [int13, int14, int15, int16] = script20844(int12, 0);
                        int29 = script8583(int11);
                        if ((int13 == 0)) {
                            if ((int12 != 1)) {
                                int28 = 1;
                            } else {
                                int28 = 0;
                            };
                        } else {
                            int28 = 0;
                        };
                        if ((DB_GETFIELDCOUNT(int2, 1425568) > 0)) {
                            int3 = dbrow_getfield(int2, 1425568, 0);
                        };
                        string2 = script20466(int13, int3, int12);
                        script10033(UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1, 4128);
                        int33 = dbrow_getfield(int2, 1425728, 0);
                        stack(int11);
                        int32 = script20846(int12, 0);
                        if ((int28 == 0)) {
                            if ((int32 == 1)) {
                                string3 = `-${TOSTRING_LOCALISED(int16, 1)}%`;
                                string4 = script20845(int13, int15, int12);
                            } else {
                                if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                    string3 = dbrow_getfield(int2, 1425680, 0);
                                } else {
                                    string3 = "";
                                };
                                string4 = "";
                            };
                        } else {
                            if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                string3 = dbrow_getfield(int2, 1425680, 0);
                            } else {
                                string3 = "";
                            };
                            string4 = "";
                        };
                        if ((((int26 == 1) || (int27 == 3)) || (int27 == 1))) {
                            CC_SETOP(1, "Preview");
                            int34 = 1;
                        } else {
                            CC_SETOP(1, "");
                            int34 = 0;
                        };
                        if ((int26 == 0)) {
                            if ((int27 == 1)) {
                                int35 = 1;
                            } else {
                                int35 = 0;
                            };
                        } else {
                            int35 = 0;
                        };
                        stack(int8);
                        script20616(string0, int10, string2, int12, string3, int32, 6, 6, 1, 1, int34, int28, script20658(int11), int29, string4, int33, int35);
                    } else {
                        if ((int21 == -1)) {
                            script12478(`Featured item in position ${inttostring(int0, 10)} has no store item or graphic provided. Defaulting.`);
                            int1 = 17529;
                        };
                        if ((DB_GETFIELDCOUNT(int1, 1417536) > 0)) {
                            string3 = dbrow_getfield(int1, 1417536, 0);
                        } else {
                            string3 = "";
                        };
                        stack(int8);
                        script20617(dbrow_getfield(int1, 1417216, 0), int21, 6, 6, 1, 1, int26, string3);
                        IF_SETOP(1, "Select", int8);
                        IF_SETONOP(callback(script20596, int8, 0), int8);
                    };
                };
            };
        } else if ((((int28 == 1) && (int13 == 0)) && (int17 < 4))) {
            if (((int26 == 1) || (int27 == 3))) {
                if ((script20843(int1) == 1)) {
                    if ((int4 == 0)) {
                        int4 = 1;
                        int8 = 97910809;
                        int17 = (int17 + 1);
                    } else if ((int5 == 0)) {
                        int5 = 1;
                        int8 = 97910810;
                        int17 = (int17 + 1);
                    } else if ((int6 == 0)) {
                        int6 = 1;
                        int8 = 97910811;
                        int17 = (int17 + 1);
                    } else if ((int7 == 0)) {
                        int7 = 1;
                        int8 = comp(1494, 28);  // marketplace_featured:carousel_standard_frame
                        int17 = (int17 + 1);
                        if (((varbitplayer_20806 == 0) && (MAP_MEMBERS() == 1))) {
                            int1 = 17529;
                            int2 = -1;
                            int26 = 1;
                            int27 = -1;
                        };
                    };
                    script15938(int8, UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1);
                    int21 = dbrow_getfield(int1, 1417264, 0);
                    if ((int2 != -1)) {
                        int9 = dbrow_getfield(int2, 1425408, 0);
                        string0 = dbrow_getfield(int2, 1425456, 0);
                        int10 = script20474(int2);
                        stack(int11);
                        [int13, int14, int15, int16] = script20844(int12, 0);
                        int29 = script8583(int11);
                        if ((int13 == 0)) {
                            if ((int12 != 1)) {
                                int28 = 1;
                            } else {
                                int28 = 0;
                            };
                        } else {
                            int28 = 0;
                        };
                        if ((DB_GETFIELDCOUNT(int2, 1425568) > 0)) {
                            int3 = dbrow_getfield(int2, 1425568, 0);
                        };
                        string2 = script20466(int13, int3, int12);
                        script10033(UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1, 4128);
                        int33 = dbrow_getfield(int2, 1425728, 0);
                        stack(int11);
                        int32 = script20846(int12, 0);
                        if ((int28 == 0)) {
                            if ((int32 == 1)) {
                                string3 = `-${TOSTRING_LOCALISED(int16, 1)}%`;
                                string4 = script20845(int13, int15, int12);
                            } else {
                                if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                    string3 = dbrow_getfield(int2, 1425680, 0);
                                } else {
                                    string3 = "";
                                };
                                string4 = "";
                            };
                        } else {
                            if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                string3 = dbrow_getfield(int2, 1425680, 0);
                            } else {
                                string3 = "";
                            };
                            string4 = "";
                        };
                        if ((((int26 == 1) || (int27 == 3)) || (int27 == 1))) {
                            CC_SETOP(1, "Preview");
                            int34 = 1;
                        } else {
                            CC_SETOP(1, "");
                            int34 = 0;
                        };
                        if ((int26 == 0)) {
                            if ((int27 == 1)) {
                                int35 = 1;
                            } else {
                                int35 = 0;
                            };
                        } else {
                            int35 = 0;
                        };
                        stack(int8);
                        script20616(string0, int10, string2, int12, string3, int32, 6, 6, 1, 1, int34, int28, script20658(int11), int29, string4, int33, int35);
                    } else {
                        if ((int21 == -1)) {
                            script12478(`Featured item in position ${inttostring(int0, 10)} has no store item or graphic provided. Defaulting.`);
                            int1 = 17529;
                        };
                        if ((DB_GETFIELDCOUNT(int1, 1417536) > 0)) {
                            string3 = dbrow_getfield(int1, 1417536, 0);
                        } else {
                            string3 = "";
                        };
                        stack(int8);
                        script20617(dbrow_getfield(int1, 1417216, 0), int21, 6, 6, 1, 1, int26, string3);
                        IF_SETOP(1, "Select", int8);
                        IF_SETONOP(callback(script20596, int8, 0), int8);
                    };
                };
            } else if ((((int27 == 1) && (int28 == 0)) && (script20843(int1) == 1))) {
                if ((int4 == 0)) {
                    int4 = 1;
                    int8 = 97910809;
                    int17 = (int17 + 1);
                } else if ((int5 == 0)) {
                    int5 = 1;
                    int8 = 97910810;
                    int17 = (int17 + 1);
                } else if ((int6 == 0)) {
                    int6 = 1;
                    int8 = 97910811;
                    int17 = (int17 + 1);
                } else if ((int7 == 0)) {
                    int7 = 1;
                    int8 = comp(1494, 28);  // marketplace_featured:carousel_standard_frame
                    int17 = (int17 + 1);
                    if (((varbitplayer_20806 == 0) && (MAP_MEMBERS() == 1))) {
                        int1 = 17529;
                        int2 = -1;
                        int26 = 1;
                        int27 = -1;
                    };
                };
                script15938(int8, UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1);
                int21 = dbrow_getfield(int1, 1417264, 0);
                if ((int2 != -1)) {
                    int9 = dbrow_getfield(int2, 1425408, 0);
                    string0 = dbrow_getfield(int2, 1425456, 0);
                    int10 = script20474(int2);
                    stack(int11);
                    [int13, int14, int15, int16] = script20844(int12, 0);
                    int29 = script8583(int11);
                    if ((int13 == 0)) {
                        if ((int12 != 1)) {
                            int28 = 1;
                        } else {
                            int28 = 0;
                        };
                    } else {
                        int28 = 0;
                    };
                    if ((DB_GETFIELDCOUNT(int2, 1425568) > 0)) {
                        int3 = dbrow_getfield(int2, 1425568, 0);
                    };
                    string2 = script20466(int13, int3, int12);
                    script10033(UI_GETCATEGORY(IF_GETNEXTSUBID(int8)), UI_GETDYNID(IF_GETNEXTSUBID(int8)), 0, 0, 1, 1, 0, 0, 1, 1, 4128);
                    int33 = dbrow_getfield(int2, 1425728, 0);
                    stack(int11);
                    int32 = script20846(int12, 0);
                    if ((int28 == 0)) {
                        if ((int32 == 1)) {
                            string3 = `-${TOSTRING_LOCALISED(int16, 1)}%`;
                            string4 = script20845(int13, int15, int12);
                        } else {
                            if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                                string3 = dbrow_getfield(int2, 1425680, 0);
                            } else {
                                string3 = "";
                            };
                            string4 = "";
                        };
                    } else {
                        if ((DB_GETFIELDCOUNT(int2, 1425680) > 0)) {
                            string3 = dbrow_getfield(int2, 1425680, 0);
                        } else {
                            string3 = "";
                        };
                        string4 = "";
                    };
                    if ((((int26 == 1) || (int27 == 3)) || (int27 == 1))) {
                        CC_SETOP(1, "Preview");
                        int34 = 1;
                    } else {
                        CC_SETOP(1, "");
                        int34 = 0;
                    };
                    if ((int26 == 0)) {
                        if ((int27 == 1)) {
                            int35 = 1;
                        } else {
                            int35 = 0;
                        };
                    } else {
                        int35 = 0;
                    };
                    stack(int8);
                    script20616(string0, int10, string2, int12, string3, int32, 6, 6, 1, 1, int34, int28, script20658(int11), int29, string4, int33, int35);
                } else {
                    if ((int21 == -1)) {
                        script12478(`Featured item in position ${inttostring(int0, 10)} has no store item or graphic provided. Defaulting.`);
                        int1 = 17529;
                    };
                    if ((DB_GETFIELDCOUNT(int1, 1417536) > 0)) {
                        string3 = dbrow_getfield(int1, 1417536, 0);
                    } else {
                        string3 = "";
                    };
                    stack(int8);
                    script20617(dbrow_getfield(int1, 1417216, 0), int21, 6, 6, 1, 1, int26, string3);
                    IF_SETOP(1, "Select", int8);
                    IF_SETONOP(callback(script20596, int8, 0), int8);
                };
            };
        };
    };
    int0 = -1;
    stack(0);
    stack(74);
    stack(9966);
    int0 = (int0 + 1);
    while ((enum_getvalue(int0) != -1)) {
        int1 = enum_getvalue(0, 74, 9966, int0);
        if ((int1 != -1)) {
            if ((script20843(int1) == 1)) {
                if ((int24 == -1)) {
                    int24 = int1;
                } else if ((int25 == -1)) {
                    int25 = int1;
                } else {
                    int23 = int1;
                };
                int22 = (int22 + 1);
            } else if ((int1 == -1)) {
                unk11016(`no dbrow found for featured carousel item ${inttostring(int0, 10)}. Skipping.`);
            };
        } else if ((int1 == -1)) {
            unk11016(`no dbrow found for featured carousel item ${inttostring(int0, 10)}. Skipping.`);
        };
    };
    if ((int23 != -1)) {
        script20598(97910787, int23);
    };
    if ((int24 != -1)) {
        script20598(97910789, int24);
    };
    if ((int25 != -1)) {
        script20598(97910790, int25);
    };
    if ((int22 > 1)) {
        if ((int22 == 2)) {
            script20598(97910787, int25);
        };
        script20850(int22);
        IF_SETHIDE(false, comp(1494, 2));  // marketplace_featured:preview_triggerop_layer
        IF_SETHIDE(true, comp(1494, 22));  // marketplace_featured:carousel_price_layer
    } else {
        IF_SETHIDE(true, comp(1494, 2));  // marketplace_featured:preview_triggerop_layer
        IF_SETHIDE(false, comp(1494, 22));  // marketplace_featured:carousel_price_layer
        script20598(97910806, int24);
    };
    script20595();
    return;
}