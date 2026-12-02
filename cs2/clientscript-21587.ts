//
function script21587(): void {
    if ((int2 == 1)) {
        stack(int0);
        script21586();
        if (BRANCH_EQUALS(1)) {
            stack(int1);
            stack(0);
            return;
        };
    };
    var string0 = "<sprite=21341> ";
    var string1 = "<br><sprite=21341> ";
    var int3 = int0;
    var int4 = -1;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 1;
    var int9 = int2;
    var int10 = 0;
    var int11 = -1;
    var int12 = -1;
    var string2 = "";
    var string3 = "";
    var int13 = -1;
    var int14 = -1;
    while ((int0 != -1)) {
        if ((int5 < 10)) {
            int5 = (int5 + 1);
            int4 = item_getparam(int0, 2655);
            if ((int4 != -1)) {
                if ((int4 != int0)) {
                    stack(int4);
                    script21586();
                    if (BRANCH_EQUALS(0)) {
                        if ((item_getparam(int4, 2640) == 16)) {
                            if (((item_getparam(int4, 2655) != -1) || (item_getparam(int4, 2675) != -1))) {
                                var int0 = int4;
                            } else {
                                int0 = -1;
                            };
                        } else {
                            int0 = -1;
                        };
                    } else {
                        int0 = -1;
                    };
                } else {
                    int0 = -1;
                };
            } else {
                int0 = -1;
            };
        };
        if ((int5 > 1)) {
            int9 = 1;
        };
        int6 = int5;
        int6 = (int6 - 1);
        while ((int6 >= 0)) {
            int0 = int3;
            int7 = 0;
            while ((int7 < int6)) {
                int0 = item_getparam(int0, 2655);
                int7 = (int7 + 1);
            };
            int10 = 0;
            int13 = item_getparam(int0, 2650);
            int14 = item_getparam(int0, 2990);
            int11 = item_getparam(int0, 2655);
            int12 = item_getparam(int0, 2675);
            if (((int13 != -1) || (int14 != -1))) {
                string3 = "Base Tools";
                if ((int9 == 1)) {
                    string3 = `Step ${inttostring(int8, 10)} tools`;
                };
                stack(string0);
                stack(int0);
                stack(1);
                stack(string1);
                script21277();
                string2 = ``;
                stack(string3);
                stack(int1);
                script21579();
                var int1 = [];
                stack(string2);
                stack(int1);
                script21580();
                int1 = [];
                int10 = 1;
            };
            if (((int11 != -1) || (int12 != -1))) {
                string3 = `Base Ingredients (${OC_NAME(int0)})`;
                if ((int9 == 1)) {
                    string3 = `Step ${inttostring(int8, 10)} ingredients (${OC_NAME(int0)})`;
                };
                string2 = `${string0}${script12104(int0, 1, string1)}`;
                stack(string3);
                stack(int1);
                script21579();
                int1 = [];
                stack(string2);
                stack(int1);
                script21580();
                int1 = [];
                int10 = 1;
            };
            if ((int10 == 1)) {
                int8 = (int8 + 1);
            };
        };
        if (((int9 == 0) || (int8 == 1))) {
            stack(int1);
            stack(0);
            return;
        };
        stack(int1);
        stack(int8);
        return;
    };
    if ((int5 > 1)) {
        int9 = 1;
    };
    int6 = int5;
    int6 = (int6 - 1);
    while ((int6 >= 0)) {
        int0 = int3;
        int7 = 0;
        while ((int7 < int6)) {
            int0 = item_getparam(int0, 2655);
            int7 = (int7 + 1);
        };
        int10 = 0;
        int13 = item_getparam(int0, 2650);
        int14 = item_getparam(int0, 2990);
        int11 = item_getparam(int0, 2655);
        int12 = item_getparam(int0, 2675);
        if (((int13 != -1) || (int14 != -1))) {
            string3 = "Base Tools";
            if ((int9 == 1)) {
                string3 = `Step ${inttostring(int8, 10)} tools`;
            };
            stack(string0);
            stack(int0);
            stack(1);
            stack(string1);
            script21277();
            string2 = ``;
            stack(string3);
            stack(int1);
            script21579();
            int1 = [];
            stack(string2);
            stack(int1);
            script21580();
            int1 = [];
            int10 = 1;
        };
        if (((int11 != -1) || (int12 != -1))) {
            string3 = `Base Ingredients (${OC_NAME(int0)})`;
            if ((int9 == 1)) {
                string3 = `Step ${inttostring(int8, 10)} ingredients (${OC_NAME(int0)})`;
            };
            string2 = `${string0}${script12104(int0, 1, string1)}`;
            stack(string3);
            stack(int1);
            script21579();
            int1 = [];
            stack(string2);
            stack(int1);
            script21580();
            int1 = [];
            int10 = 1;
        };
        if ((int10 == 1)) {
            int8 = (int8 + 1);
        };
    };
    if (((int9 == 0) || (int8 == 1))) {
        stack(int1);
        stack(0);
        return;
    };
    stack(int1);
    stack(int8);
    return;
}