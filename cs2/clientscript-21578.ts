//
function script21578(): void {
    CC_DELETEALL(comp(1218, 274));
    var string0 = "";
    var int2 = 0;
    var int3 = -1;
    var int4 = -1;
    var int5 = 0;
    var int6 = -1;
    var int7 = -1;
    var string1 = "";
    if ((int0 != -1)) {
        var int1 = struct_getparam(int0, 2568);
        int3 = struct_getparam(int0, 2569);
        int4 = struct_getparam(int0, 2570);
        int5 = struct_getparam(int0, 2571);
        int6 = struct_getparam(int0, 2572);
        int7 = struct_getparam(int0, 2573);
        string1 = struct_getparam(int0, 2574);
        string0 = struct_getparam(int0, 2211);
        int2 = struct_getparam(int0, 2561);
    };
    var int8 = struct_getparam(int0, 2213);
    var string2 = struct_getparam(int0, 2566);
    var int9 = struct_getparam(int0, 2567);
    var int10 = -1;
    var int11 = -1;
    var int12 = struct_getparam(int0, 2563);
    var int13 = -1;
    var int14 = -1;
    var int15 = struct_getparam(int0, 8875);
    var int16 = struct_getparam(int0, 2564);
    var int17 = -1;
    var int18 = struct_getparam(int0, 2565);
    var string3 = "<br><sprite=21341> ";
    var string4 = "<sprite=21341> ";
    var int19 = 8;
    var int20 = -1;
    var int21 = 0;
    if ((int1 != -1)) {
        switch (DB_GETROWTABLE(int1)) {
            case 5: {
                stack(int1);
                stack(string0);
                script21582();
                string0 = [];
                break;
            }
            case 86: {
                stack(int1);
                stack(string0);
                script21583();
                string0 = [];
                break;
            }
            case 88: {
                stack(int1);
                script21789();
                return;
            }
            case 94: {
                stack(int1);
                stack(string0);
                script21584();
                string0 = [];
                break;
            }
            case 235: {
                stack(int1);
                script21798();
                return;
            }
            case 370: {
                stack(int1);
                script21797();
                return;
            }
        };
    };
    if ((int8 != -1)) {
        int10 = item_getparam(int8, 2650);
        int11 = item_getparam(int8, 2990);
        int13 = item_getparam(int8, 2655);
        int14 = item_getparam(int8, 2675);
        if ((int18 == 1)) {
            int17 = item_getparam(int8, 3203);
        };
    };
    if ((STRING_LENGTH(string0) > 0)) {
        stack(string0);
        stack(int19);
        script21580();
        int19 = [];
        if (((STRING_LENGTH(string2) > 0) || (int9 != -1))) {
            stack(int19);
            script21581();
            int19 = [];
        } else if (((int10 != -1) || (int11 != -1))) {
            if ((int2 == 1)) {
                stack(int19);
                script21581();
                int19 = [];
            } else if (((int13 != -1) || (int14 != -1))) {
                if ((((int2 == 1) || (int16 != -1)) || (int17 != -1))) {
                    stack(int19);
                    script21581();
                    int19 = [];
                };
            } else if (((int16 != -1) || (int17 != -1))) {
                stack(int19);
                script21581();
                int19 = [];
            };
        } else if (((int13 != -1) || (int14 != -1))) {
            if ((((int2 == 1) || (int16 != -1)) || (int17 != -1))) {
                stack(int19);
                script21581();
                int19 = [];
            };
        } else if (((int16 != -1) || (int17 != -1))) {
            stack(int19);
            script21581();
            int19 = [];
        };
    };
    var int22 = 0;
    var int23 = 0;
    var int24 = struct_getparam(int0, 2215);
    var int25 = struct_getparam(int0, 2220);
    switch (int24) {
        case 16: {
            if ((int5 != -1)) {
                stack(int5);
                stack(int19);
                script21585();
                int19 = [];
            };
            if ((int6 != -1)) {
                if ((int2 == 1)) {
                    if (((int13 != -1) || (int14 != -1))) {
                        int23 = 1;
                    };
                };
                stack(int6);
                stack(int19);
                stack(int23);
                script21587();
                [int19, int22] = [];
            };
            break;
        }
        case 11: {
            if ((int5 != -1)) {
                stack(int5);
                stack(int19);
                script21588();
                int19 = [];
            };
            if ((int6 != -1)) {
                stack(int6);
                stack(int19);
                script21589();
                int19 = [];
            };
            break;
        }
        case 25: {
            if ((int25 == 4)) {
                stack(int0);
                stack(int19);
                script21590();
                int19 = [];
            };
            if ((int25 == 3)) {
                stack(int0);
                stack(int19);
                script21591();
                int19 = [];
            };
            break;
        }
        case 15: {
            if (((int25 == 4) && (int3 != -1))) {
                stack(int3);
                stack(int19);
                script21594();
                int19 = [];
            };
            break;
        }
        case 21: {
            if ((((int6 != -1) && (int5 > 0)) && (STRING_LENGTH(string1) > 0))) {
                stack(int6);
                stack(int5);
                stack(string1);
                stack(int4);
                stack(int19);
                script21592();
                int19 = [];
            };
            if (((int1 != -1) && (DB_GETROWTABLE(int1) == 29))) {
                stack(int1);
                stack(int19);
                script21593();
                int19 = [];
            };
            break;
        }
        case 19: {
            if (((int25 == 5) && (int6 != -1))) {
                stack(int6);
                stack(int19);
                script21595();
                int19 = [];
            };
            break;
        }
        case 23: {
            if ((int5 != -1)) {
                stack(int5);
                stack(int19);
                script21596();
                int19 = [];
            };
            if ((STRING_LENGTH(string1) > 0)) {
                stack(string1);
                stack(int19);
                script21597();
                int19 = [];
            };
            break;
        }
        case 4: {
            if ((int3 != -1)) {
                stack(int3);
                stack(int19);
                script21598();
                int19 = [];
            };
            break;
        }
        case 3: {
            if (((int25 == 5) && (STRING_LENGTH(string1) > 0))) {
                stack(string1);
                stack(int19);
                script21599();
                int19 = [];
            };
            break;
        }
        case 20: {
            if (((int25 == 4) && (int7 != -1))) {
                stack(int7);
                stack(int19);
                script21600();
                int19 = [];
            };
            if (((int25 == 5) && (int4 != -1))) {
                stack(int4);
                stack(int19);
                script21601();
                int19 = [];
            };
            break;
        }
    };
    var string5 = "Locations";
    var int26 = 0;
    if ((STRING_LENGTH(string2) > 0)) {
        stack("Location");
        stack(int19);
        script21579();
        int19 = [];
        stack(`${string4}${string2}`);
        stack(int19);
        script21580();
        int19 = [];
    } else if ((int9 != -1)) {
        if ((int24 == 21)) {
            if ((int6 != -1)) {
                if ((int5 > 0)) {
                    if ((STRING_LENGTH(string1) > 0)) {
                        int26 = (STRING_INDEXOF_STRING(string1, " ", 0) + 1);
                        string5 = `${script1814(SUBSTRING(string1, int26, STRING_LENGTH(string1)))} locations`;
                        stack(string5);
                        stack(int19);
                        script21579();
                        int19 = [];
                    } else {
                        stack("Locations");
                        stack(int19);
                        script21579();
                        int19 = [];
                    };
                } else {
                    stack("Locations");
                    stack(int19);
                    script21579();
                    int19 = [];
                };
            } else {
                stack("Locations");
                stack(int19);
                script21579();
                int19 = [];
            };
        } else {
            stack("Locations");
            stack(int19);
            script21579();
            int19 = [];
        };
        int21 = ENUM_GETOUTPUTCOUNT(int9);
        string0 = "";
        int20 = (int20 + 1);
        while ((int20 < int21)) {
            if ((int20 > 0)) {
                string0 = strconcat(string0, "<br>");
            };
            string0 = strconcat(string0, `${string4}${enum_getvalue(0, 36, int9, int20)}`);
        };
        stack(string0);
        stack(int19);
        script21580();
        int19 = [];
    };
    var string6 = "";
    if ((int2 == 1)) {
        if (((int10 != -1) || (int11 != -1))) {
            string6 = "Tools";
            if ((int22 > 0)) {
                string6 = `Step ${inttostring(int22, 10)} tools`;
            };
            stack(string6);
            stack(int19);
            script21579();
            int19 = [];
            stack(string4);
            stack(int8);
            stack(int12);
            stack(string3);
            script21277();
            string0 = ``;
            stack(string0);
            stack(int19);
            script21580();
            int19 = [];
        };
    };
    if ((int2 == 1)) {
        if (((int13 != -1) || (int14 != -1))) {
            if ((int16 == -1)) {
                if (((int17 == -1) || (int24 == 14))) {
                    string6 = "Ingredients";
                    if ((int22 > 0)) {
                        string6 = `Step ${inttostring(int22, 10)} ingredients (${OC_NAME(int8)})`;
                    };
                    stack(string6);
                    stack(int19);
                    script21579();
                    int19 = [];
                    string0 = `${string4}${script12104(int8, int15, string3)}`;
                    stack(string0);
                    stack(int19);
                    script21580();
                    int19 = [];
                };
            } else if ((int24 == 14)) {
                string6 = "Ingredients";
                if ((int22 > 0)) {
                    string6 = `Step ${inttostring(int22, 10)} ingredients (${OC_NAME(int8)})`;
                };
                stack(string6);
                stack(int19);
                script21579();
                int19 = [];
                string0 = `${string4}${script12104(int8, int15, string3)}`;
                stack(string0);
                stack(int19);
                script21580();
                int19 = [];
            };
        };
    };
    var int27 = -1;
    var int28 = -1;
    var int29 = -1;
    var int30 = -1;
    var int31 = -1;
    var int32 = -1;
    var int33 = -1;
    var int34 = -1;
    var string7 = string4;
    if ((int16 != -1)) {
        stack("Items");
        stack(int19);
        script21579();
        int19 = [];
        int21 = ENUM_GETOUTPUTCOUNT(int16);
        int20 = -1;
        string0 = "";
        if ((int2 == 1)) {
            int20 = (int20 + 1);
            while ((int20 < int21)) {
                if ((int20 > 0)) {
                    string7 = string3;
                };
                stack(string0);
                stack(enum_getvalue(0, 33, int16, int20));
                string0 = script17670(int15, string7, ", ");
            };
        } else {
            int20 = (int20 + 1);
            while ((int20 < int21)) {
                if ((int20 > 0)) {
                    string0 = strconcat(string0, "<br>");
                };
                string0 = strconcat(string0, `${string4}${OC_NAME(enum_getvalue(0, 33, int16, int20))}`);
            };
        };
        stack(string0);
        stack(int19);
        script21580();
        int19 = [];
    } else if ((int17 != -1)) {
        stack("Items");
        stack(int19);
        script21579();
        int19 = [];
        string0 = "";
        int27 = struct_getparam(int17, 3205);
        int28 = struct_getparam(int17, 3210);
        int29 = struct_getparam(int17, 3215);
        int30 = struct_getparam(int17, 3220);
        int31 = struct_getparam(int17, 3225);
        int32 = struct_getparam(int17, 5559);
        int33 = struct_getparam(int17, 5564);
        int34 = struct_getparam(int17, 5569);
        if ((int2 == 1)) {
            if ((int27 != -1)) {
                stack(string0);
                stack(int27);
                string0 = script17670(int15, string4, ", ");
            };
            if ((int28 != -1)) {
                stack(string0);
                stack(int28);
                string0 = script17670(int15, string3, ", ");
            };
            if ((int29 != -1)) {
                stack(string0);
                stack(int29);
                string0 = script17670(int15, string3, ", ");
            };
            if ((int30 != -1)) {
                stack(string0);
                stack(int30);
                string0 = script17670(int15, string3, ", ");
            };
            if ((int31 != -1)) {
                stack(string0);
                stack(int31);
                string0 = script17670(int15, string3, ", ");
            };
            if ((int32 != -1)) {
                stack(string0);
                stack(int32);
                string0 = script17670(int15, string3, ", ");
            };
            if ((int33 != -1)) {
                stack(string0);
                stack(int33);
                string0 = script17670(int15, string3, ", ");
            };
            if ((int34 != -1)) {
                stack(string0);
                stack(int34);
                string0 = script17670(int15, string3, ", ");
            };
        } else {
            if ((int27 != -1)) {
                string0 = strconcat(string0, `<sprite=21341> ${OC_NAME(int27)}`);
            };
            if ((int28 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int28)}`);
            };
            if ((int29 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int29)}`);
            };
            if ((int30 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int30)}`);
            };
            if ((int31 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int31)}`);
            };
            if ((int32 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int32)}`);
            };
            if ((int33 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int33)}`);
            };
            if ((int34 != -1)) {
                string0 = strconcat(string0, `${string3}${OC_NAME(int34)}`);
            };
        };
        stack(string0);
        stack(int19);
        script21580();
        int19 = [];
    };
    stack(int19);
    return;
}