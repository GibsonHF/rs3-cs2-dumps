//
function script21489(): void {
    var int0 = comp(1500, 24);  // quest_journal:text_scrolling_layer
    var int1 = 98304325;
    var int2 = 2252;
    var int3 = 373;
    var int4 = varclient_8567;
    var int5 = varclient_8568;
    var int6 = varclient_8569;
    var int7 = varclient_8570;
    var int8 = varclient_8571;
    var int9 = varclient_8576;
    var int10 = 0;
    var int11 = 20;
    var int12 = MAX(300, (IF_GETWIDTH(int0) - 40));
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    var int21 = 0;
    var string0 = varclient_8572;
    var string1 = varclient_8573;
    var string2 = LOWERCASE(varclient_8575);
    var string3 = "";
    var int22 = -1;
    var int23 = -1;
    var int24 = -1;
    if ((int7 == 0)) {
        stack(int0);
        stack(10);
        stack(int5);
        stack(int12);
        script21492();
        int5 = [];
        stack(int0);
        stack(10);
        stack(int5);
        stack(0);
        stack(int12);
        stack(1);
        stack(0);
        script21491();
        int5 = (int5 + 26);
        int7 = 1;
    };
    while ((int8 == -1)) {
        if ((int4 <= int3)) {
            int22 = enum_getvalue(0, 3, int2, int4);
            if (((int22 != -1) && (quest_getparam(int22, 9462) == 0))) {
                int8 = quest_getparam(int22, 1345);
                string0 = "";
                string1 = "";
                int9 = 0;
            };
            int4 = (int4 + 1);
        };
        if ((int8 != -1)) {
            int23 = enum_getvalue(0, 3, 2252, int8);
            if ((int23 == -1)) {
                int18 = 1;
            } else {
                stack(int23);
                script21511();
                int13 = [];
            };
            while ((int23 != -1)) {
                if (((int18 == 0) && (int10 < int11))) {
                    stack(int23);
                    stack(string0);
                    script21505();
                    [int24, int14, int15, int19] = [];
                    if ((int9 != 1)) {
                        if ((int24 == -1)) {
                            int18 = 1;
                        } else {
                            stack(int24);
                            stack(string2);
                            script21500();
                            int20 = [];
                            if ((int20 == 1)) {
                                if ((varclient_8577 == 1)) {
                                    if ((int9 == 0)) {
                                        stack(int0);
                                        stack(int6);
                                        stack(int23);
                                        stack(0);
                                        stack(0);
                                        stack(int13);
                                        stack(int5);
                                        stack(int12);
                                        script21508();
                                        int5 = [];
                                        int6 = (int6 + 1);
                                        int9 = 2;
                                    };
                                    if ((int15 > 0)) {
                                        stack(int0);
                                        stack(int6);
                                        stack(int24);
                                        stack(int15);
                                        stack(int14);
                                        stack(int13);
                                        stack(int5);
                                        stack(int12);
                                        script21508();
                                        int5 = [];
                                        int6 = (int6 + 1);
                                    };
                                    stack(int23);
                                    stack(string0);
                                    stack(int19);
                                    script21506();
                                    [string0, int18] = [];
                                } else {
                                    int9 = 1;
                                    string0 = "";
                                    string1 = "";
                                };
                            } else {
                                stack(int23);
                                stack(string0);
                                stack(int19);
                                script21506();
                                [string0, int18] = [];
                            };
                            int10 = (int10 + 1);
                        };
                    } else if ((int24 == -1)) {
                        int18 = 1;
                    } else {
                        int16 = quest_getparam(int24, 1345);
                        string3 = `|${inttostring(int16, 10)}|`;
                        int21 = 0;
                        if ((STRING_INDEXOF_STRING(string1, string3, 0) != -1)) {
                            if (((int15 >= 3) && (int14 == 1))) {
                                int21 = 1;
                                int14 = 3;
                            };
                        } else {
                            string1 = strconcat(string1, string3);
                        };
                        stack(int0);
                        stack(int6);
                        stack(int24);
                        stack(int15);
                        stack(int14);
                        stack(int13);
                        stack(int5);
                        stack(int12);
                        script21508();
                        int5 = [];
                        int6 = (int6 + 1);
                        if (((int21 == 0) && (int19 == 0))) {
                            stack(int0);
                            stack(int6);
                            stack(int24);
                            stack((int15 + 1));
                            stack(int13);
                            stack(int5);
                            stack(int12);
                            script21510();
                            [int5, int6, int17] = [];
                        };
                        if ((int21 == 1)) {
                            stack(int23);
                            stack(string0);
                            stack(1);
                            script21506();
                            [string0, int18] = [];
                        } else {
                            stack(int23);
                            stack(string0);
                            stack(int19);
                            script21506();
                            [string0, int18] = [];
                        };
                        int10 = (int10 + 1);
                    };
                };
                if ((int18 == 1)) {
                    int8 = -1;
                    string0 = "";
                    string1 = "";
                    int9 = 0;
                };
                if (((int8 != -1) || (int4 <= int3))) {
                    varclient_8567 = int4;
                    varclient_8568 = int5;
                    varclient_8569 = int6;
                    varclient_8570 = int7;
                    varclient_8571 = int8;
                    varclient_8572 = string0;
                    varclient_8573 = string1;
                    varclient_8576 = int9;
                    stack(21482);
                    stack(-2147483645);
                    IF_SETONRESIZE("i", int0);
                    stack(21483);
                    stack(-2147483645);
                    IF_SETONTIMER("i", int0);
                } else {
                    if ((int6 == 0)) {
                        stack(int0);
                        stack(int6);
                        stack(`No roots found matching '${varclient_8575}'.`);
                        stack(0);
                        stack(3);
                        stack(0);
                        stack(int5);
                        stack(int12);
                        script21509();
                        int5 = [];
                        int6 = (int6 + 1);
                    };
                    IF_SETONTIMER(callback(), int0);
                    IF_SETSCROLLSIZE(IF_GETWIDTH(int0), (int5 + 20), int0);
                    script7791(int1, int0);
                };
                return;
            };
            if ((int18 == 1)) {
                int8 = -1;
                string0 = "";
                string1 = "";
                int9 = 0;
            };
        };
        if (((int8 != -1) || (int4 <= int3))) {
            varclient_8567 = int4;
            varclient_8568 = int5;
            varclient_8569 = int6;
            varclient_8570 = int7;
            varclient_8571 = int8;
            varclient_8572 = string0;
            varclient_8573 = string1;
            varclient_8576 = int9;
            stack(21482);
            stack(-2147483645);
            IF_SETONRESIZE("i", int0);
            stack(21483);
            stack(-2147483645);
            IF_SETONTIMER("i", int0);
        } else {
            if ((int6 == 0)) {
                stack(int0);
                stack(int6);
                stack(`No roots found matching '${varclient_8575}'.`);
                stack(0);
                stack(3);
                stack(0);
                stack(int5);
                stack(int12);
                script21509();
                int5 = [];
                int6 = (int6 + 1);
            };
            IF_SETONTIMER(callback(), int0);
            IF_SETSCROLLSIZE(IF_GETWIDTH(int0), (int5 + 20), int0);
            script7791(int1, int0);
        };
        return;
    };
    if ((int8 != -1)) {
        int23 = enum_getvalue(0, 3, 2252, int8);
        if ((int23 == -1)) {
            int18 = 1;
        } else {
            stack(int23);
            script21511();
            int13 = [];
        };
        while ((int23 != -1)) {
            if (((int18 == 0) && (int10 < int11))) {
                stack(int23);
                stack(string0);
                script21505();
                [int24, int14, int15, int19] = [];
                if ((int9 != 1)) {
                    if ((int24 == -1)) {
                        int18 = 1;
                    } else {
                        stack(int24);
                        stack(string2);
                        script21500();
                        int20 = [];
                        if ((int20 == 1)) {
                            if ((varclient_8577 == 1)) {
                                if ((int9 == 0)) {
                                    stack(int0);
                                    stack(int6);
                                    stack(int23);
                                    stack(0);
                                    stack(0);
                                    stack(int13);
                                    stack(int5);
                                    stack(int12);
                                    script21508();
                                    int5 = [];
                                    int6 = (int6 + 1);
                                    int9 = 2;
                                };
                                if ((int15 > 0)) {
                                    stack(int0);
                                    stack(int6);
                                    stack(int24);
                                    stack(int15);
                                    stack(int14);
                                    stack(int13);
                                    stack(int5);
                                    stack(int12);
                                    script21508();
                                    int5 = [];
                                    int6 = (int6 + 1);
                                };
                                stack(int23);
                                stack(string0);
                                stack(int19);
                                script21506();
                                [string0, int18] = [];
                            } else {
                                int9 = 1;
                                string0 = "";
                                string1 = "";
                            };
                        } else {
                            stack(int23);
                            stack(string0);
                            stack(int19);
                            script21506();
                            [string0, int18] = [];
                        };
                        int10 = (int10 + 1);
                    };
                } else if ((int24 == -1)) {
                    int18 = 1;
                } else {
                    int16 = quest_getparam(int24, 1345);
                    string3 = `|${inttostring(int16, 10)}|`;
                    int21 = 0;
                    if ((STRING_INDEXOF_STRING(string1, string3, 0) != -1)) {
                        if (((int15 >= 3) && (int14 == 1))) {
                            int21 = 1;
                            int14 = 3;
                        };
                    } else {
                        string1 = strconcat(string1, string3);
                    };
                    stack(int0);
                    stack(int6);
                    stack(int24);
                    stack(int15);
                    stack(int14);
                    stack(int13);
                    stack(int5);
                    stack(int12);
                    script21508();
                    int5 = [];
                    int6 = (int6 + 1);
                    if (((int21 == 0) && (int19 == 0))) {
                        stack(int0);
                        stack(int6);
                        stack(int24);
                        stack((int15 + 1));
                        stack(int13);
                        stack(int5);
                        stack(int12);
                        script21510();
                        [int5, int6, int17] = [];
                    };
                    if ((int21 == 1)) {
                        stack(int23);
                        stack(string0);
                        stack(1);
                        script21506();
                        [string0, int18] = [];
                    } else {
                        stack(int23);
                        stack(string0);
                        stack(int19);
                        script21506();
                        [string0, int18] = [];
                    };
                    int10 = (int10 + 1);
                };
            };
            if ((int18 == 1)) {
                int8 = -1;
                string0 = "";
                string1 = "";
                int9 = 0;
            };
            if (((int8 != -1) || (int4 <= int3))) {
                varclient_8567 = int4;
                varclient_8568 = int5;
                varclient_8569 = int6;
                varclient_8570 = int7;
                varclient_8571 = int8;
                varclient_8572 = string0;
                varclient_8573 = string1;
                varclient_8576 = int9;
                stack(21482);
                stack(-2147483645);
                IF_SETONRESIZE("i", int0);
                stack(21483);
                stack(-2147483645);
                IF_SETONTIMER("i", int0);
            } else {
                if ((int6 == 0)) {
                    stack(int0);
                    stack(int6);
                    stack(`No roots found matching '${varclient_8575}'.`);
                    stack(0);
                    stack(3);
                    stack(0);
                    stack(int5);
                    stack(int12);
                    script21509();
                    int5 = [];
                    int6 = (int6 + 1);
                };
                IF_SETONTIMER(callback(), int0);
                IF_SETSCROLLSIZE(IF_GETWIDTH(int0), (int5 + 20), int0);
                script7791(int1, int0);
            };
            return;
        };
        if ((int18 == 1)) {
            int8 = -1;
            string0 = "";
            string1 = "";
            int9 = 0;
        };
    };
    if (((int8 != -1) || (int4 <= int3))) {
        varclient_8567 = int4;
        varclient_8568 = int5;
        varclient_8569 = int6;
        varclient_8570 = int7;
        varclient_8571 = int8;
        varclient_8572 = string0;
        varclient_8573 = string1;
        varclient_8576 = int9;
        stack(21482);
        stack(-2147483645);
        IF_SETONRESIZE("i", int0);
        stack(21483);
        stack(-2147483645);
        IF_SETONTIMER("i", int0);
    } else {
        if ((int6 == 0)) {
            stack(int0);
            stack(int6);
            stack(`No roots found matching '${varclient_8575}'.`);
            stack(0);
            stack(3);
            stack(0);
            stack(int5);
            stack(int12);
            script21509();
            int5 = [];
            int6 = (int6 + 1);
        };
        IF_SETONTIMER(callback(), int0);
        IF_SETSCROLLSIZE(IF_GETWIDTH(int0), (int5 + 20), int0);
        script7791(int1, int0);
    };
    return;
}