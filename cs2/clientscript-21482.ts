//
function script21482(): void {
    IF_SETONRESIZE(callback(), int0);
    if ((STRING_LENGTH(varclient_8575) > 0)) {
        script21489();
        return;
    };
    var int1 = comp(1500, 24);  // quest_journal:text_scrolling_layer
    var int2 = 98304325;
    var int3 = 2252;
    var int4 = 373;
    var int5 = varclient_8566;
    var int6 = varclient_8567;
    var int7 = varclient_8568;
    var int8 = varclient_8569;
    var int9 = varclient_8570;
    var int10 = varclient_8571;
    var int11 = 0;
    var int12 = 20;
    var int13 = MAX(300, (IF_GETWIDTH(int1) - 40));
    var int14 = -1;
    var int15 = -1;
    var int16 = -1;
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
    var string0 = varclient_8572;
    var string1 = varclient_8573;
    var string2 = "";
    if ((int9 == 0)) {
        if ((int8 == 0)) {
            stack(int1);
            stack(10);
            stack(int7);
            stack(int13);
            script21492();
            int7 = [];
        };
        stack(int1);
        stack(10);
        stack(int7);
        stack(int5);
        stack(int13);
        stack(1);
        stack(0);
        script21491();
        int7 = (int7 + 26);
        int9 = 1;
    };
    while ((int10 == -1)) {
        if ((int6 <= int4)) {
            int14 = enum_getvalue(0, 3, int3, int6);
            if (((int14 != -1) && (quest_getparam(int14, 9462) == 0))) {
                stack(int14);
                script21511();
                int17 = [];
                if ((int17 == int5)) {
                    int10 = quest_getparam(int14, 1345);
                    string0 = "";
                };
            };
            int6 = (int6 + 1);
        };
        if ((int10 != -1)) {
            int15 = enum_getvalue(0, 3, 2252, int10);
            while ((int15 != -1)) {
                if (((int26 == 0) && (int11 < int12))) {
                    stack(int15);
                    stack(string0);
                    script21505();
                    [int16, int19, int20, int25] = [];
                    if ((int16 == -1)) {
                        int26 = 1;
                    } else {
                        int21 = quest_getparam(int16, 1345);
                        int22 = QUEST_QUESTREQ_COUNT(int16);
                        string2 = `|${inttostring(int21, 10)}|`;
                        int24 = 0;
                        if ((STRING_INDEXOF_STRING(string1, string2, 0) != -1)) {
                            if (((int20 >= 3) && (int19 == 1))) {
                                int24 = 1;
                                int19 = 3;
                            };
                        } else {
                            string1 = strconcat(string1, string2);
                        };
                        stack(int1);
                        stack(int8);
                        stack(int16);
                        stack(int20);
                        stack(int19);
                        stack(int5);
                        stack(int7);
                        stack(int13);
                        script21508();
                        int7 = [];
                        int8 = (int8 + 1);
                        if (((int24 == 0) && (int25 == 0))) {
                            stack(int1);
                            stack(int8);
                            stack(int16);
                            stack((int20 + 1));
                            stack(int5);
                            stack(int7);
                            stack(int13);
                            script21510();
                            [int7, int8, int23] = [];
                            int11 = (int11 + int23);
                        };
                        if ((int24 == 1)) {
                            stack(int15);
                            stack(string0);
                            stack(1);
                            script21506();
                            [string0, int26] = [];
                        } else {
                            stack(int15);
                            stack(string0);
                            stack(int25);
                            script21506();
                            [string0, int26] = [];
                        };
                        int11 = (int11 + 1);
                    };
                };
                if ((int26 == 1)) {
                    int10 = -1;
                    string0 = "";
                };
                if (((int10 != -1) || (int6 <= int4))) {
                    varclient_8566 = int5;
                    varclient_8567 = int6;
                    varclient_8568 = int7;
                    varclient_8569 = int8;
                    varclient_8570 = int9;
                    varclient_8571 = int10;
                    varclient_8572 = string0;
                    varclient_8573 = string1;
                    stack(21482);
                    stack(-2147483645);
                    IF_SETONRESIZE("i", int1);
                    stack(21483);
                    stack(-2147483645);
                    IF_SETONTIMER("i", int1);
                } else {
                    stack(int5);
                    script21513();
                    int18 = [];
                    if ((int18 > 0)) {
                        string0 = "";
                        varclient_8566 = int18;
                        varclient_8567 = 0;
                        varclient_8568 = (int7 + 10);
                        varclient_8569 = int8;
                        varclient_8570 = 0;
                        varclient_8571 = -1;
                        varclient_8572 = string0;
                        varclient_8573 = string1;
                        stack(21482);
                        stack(-2147483645);
                        IF_SETONRESIZE("i", int1);
                        stack(21483);
                        stack(-2147483645);
                        IF_SETONTIMER("i", int1);
                    } else {
                        IF_SETONTIMER(callback(), int1);
                        IF_SETSCROLLSIZE(IF_GETWIDTH(int1), (int7 + 20), int1);
                        script7791(int2, int1);
                    };
                };
                return;
            };
            if ((int26 == 1)) {
                int10 = -1;
                string0 = "";
            };
        };
        if (((int10 != -1) || (int6 <= int4))) {
            varclient_8566 = int5;
            varclient_8567 = int6;
            varclient_8568 = int7;
            varclient_8569 = int8;
            varclient_8570 = int9;
            varclient_8571 = int10;
            varclient_8572 = string0;
            varclient_8573 = string1;
            stack(21482);
            stack(-2147483645);
            IF_SETONRESIZE("i", int1);
            stack(21483);
            stack(-2147483645);
            IF_SETONTIMER("i", int1);
        } else {
            stack(int5);
            script21513();
            int18 = [];
            if ((int18 > 0)) {
                string0 = "";
                varclient_8566 = int18;
                varclient_8567 = 0;
                varclient_8568 = (int7 + 10);
                varclient_8569 = int8;
                varclient_8570 = 0;
                varclient_8571 = -1;
                varclient_8572 = string0;
                varclient_8573 = string1;
                stack(21482);
                stack(-2147483645);
                IF_SETONRESIZE("i", int1);
                stack(21483);
                stack(-2147483645);
                IF_SETONTIMER("i", int1);
            } else {
                IF_SETONTIMER(callback(), int1);
                IF_SETSCROLLSIZE(IF_GETWIDTH(int1), (int7 + 20), int1);
                script7791(int2, int1);
            };
        };
        return;
    };
    if ((int10 != -1)) {
        int15 = enum_getvalue(0, 3, 2252, int10);
        while ((int15 != -1)) {
            if (((int26 == 0) && (int11 < int12))) {
                stack(int15);
                stack(string0);
                script21505();
                [int16, int19, int20, int25] = [];
                if ((int16 == -1)) {
                    int26 = 1;
                } else {
                    int21 = quest_getparam(int16, 1345);
                    int22 = QUEST_QUESTREQ_COUNT(int16);
                    string2 = `|${inttostring(int21, 10)}|`;
                    int24 = 0;
                    if ((STRING_INDEXOF_STRING(string1, string2, 0) != -1)) {
                        if (((int20 >= 3) && (int19 == 1))) {
                            int24 = 1;
                            int19 = 3;
                        };
                    } else {
                        string1 = strconcat(string1, string2);
                    };
                    stack(int1);
                    stack(int8);
                    stack(int16);
                    stack(int20);
                    stack(int19);
                    stack(int5);
                    stack(int7);
                    stack(int13);
                    script21508();
                    int7 = [];
                    int8 = (int8 + 1);
                    if (((int24 == 0) && (int25 == 0))) {
                        stack(int1);
                        stack(int8);
                        stack(int16);
                        stack((int20 + 1));
                        stack(int5);
                        stack(int7);
                        stack(int13);
                        script21510();
                        [int7, int8, int23] = [];
                        int11 = (int11 + int23);
                    };
                    if ((int24 == 1)) {
                        stack(int15);
                        stack(string0);
                        stack(1);
                        script21506();
                        [string0, int26] = [];
                    } else {
                        stack(int15);
                        stack(string0);
                        stack(int25);
                        script21506();
                        [string0, int26] = [];
                    };
                    int11 = (int11 + 1);
                };
            };
            if ((int26 == 1)) {
                int10 = -1;
                string0 = "";
            };
            if (((int10 != -1) || (int6 <= int4))) {
                varclient_8566 = int5;
                varclient_8567 = int6;
                varclient_8568 = int7;
                varclient_8569 = int8;
                varclient_8570 = int9;
                varclient_8571 = int10;
                varclient_8572 = string0;
                varclient_8573 = string1;
                stack(21482);
                stack(-2147483645);
                IF_SETONRESIZE("i", int1);
                stack(21483);
                stack(-2147483645);
                IF_SETONTIMER("i", int1);
            } else {
                stack(int5);
                script21513();
                int18 = [];
                if ((int18 > 0)) {
                    string0 = "";
                    varclient_8566 = int18;
                    varclient_8567 = 0;
                    varclient_8568 = (int7 + 10);
                    varclient_8569 = int8;
                    varclient_8570 = 0;
                    varclient_8571 = -1;
                    varclient_8572 = string0;
                    varclient_8573 = string1;
                    stack(21482);
                    stack(-2147483645);
                    IF_SETONRESIZE("i", int1);
                    stack(21483);
                    stack(-2147483645);
                    IF_SETONTIMER("i", int1);
                } else {
                    IF_SETONTIMER(callback(), int1);
                    IF_SETSCROLLSIZE(IF_GETWIDTH(int1), (int7 + 20), int1);
                    script7791(int2, int1);
                };
            };
            return;
        };
        if ((int26 == 1)) {
            int10 = -1;
            string0 = "";
        };
    };
    if (((int10 != -1) || (int6 <= int4))) {
        varclient_8566 = int5;
        varclient_8567 = int6;
        varclient_8568 = int7;
        varclient_8569 = int8;
        varclient_8570 = int9;
        varclient_8571 = int10;
        varclient_8572 = string0;
        varclient_8573 = string1;
        stack(21482);
        stack(-2147483645);
        IF_SETONRESIZE("i", int1);
        stack(21483);
        stack(-2147483645);
        IF_SETONTIMER("i", int1);
    } else {
        stack(int5);
        script21513();
        int18 = [];
        if ((int18 > 0)) {
            string0 = "";
            varclient_8566 = int18;
            varclient_8567 = 0;
            varclient_8568 = (int7 + 10);
            varclient_8569 = int8;
            varclient_8570 = 0;
            varclient_8571 = -1;
            varclient_8572 = string0;
            varclient_8573 = string1;
            stack(21482);
            stack(-2147483645);
            IF_SETONRESIZE("i", int1);
            stack(21483);
            stack(-2147483645);
            IF_SETONTIMER("i", int1);
        } else {
            IF_SETONTIMER(callback(), int1);
            IF_SETSCROLLSIZE(IF_GETWIDTH(int1), (int7 + 20), int1);
            script7791(int2, int1);
        };
    };
    return;
}