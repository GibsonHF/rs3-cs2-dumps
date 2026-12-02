//
function script21641(): void {
    if ((int0 == -1)) {
        stack(0);
        return;
    };
    var int3 = 0;
    var int4 = int1;
    var int5 = 2;
    CC_DELETEALL(int2);
    var int6 = 0;
    var int7 = 0;
    var int8 = 1;
    var int9 = 1;
    var int10 = (3 + 5);
    var int11 = ((IF_GETWIDTH(int2) - int10) - 5);
    var int12 = 0;
    var string0 = item_getparam(int0, 9556);
    var int13 = item_getparam(int0, 9557);
    var int14 = item_getparam(int0, 2989);
    if ((int14 == -1)) {
        int14 = int0;
    };
    var string1 = "";
    var string2 = "";
    var int15 = -1;
    var int16 = -1;
    var string3 = "";
    var int17 = 0;
    var int18 = 0;
    if ((STRING_LENGTH(string0) > 0)) {
        int4 = (int4 + int5);
        int6 = int3;
        int3 = script7132(int2, int3);
        int12 = int11;
        script7134(int2, string0, 26, 1, int4, int10, int12, int3);
        int7 = (int4 + CC_GETHEIGHT());
        int3 = (int3 + 1);
        script7133(0, (int4 - 1), IF_GETWIDTH(int2), ((int7 - int4) + 3), int2, int6);
        int4 = (int7 + int5);
    };
    switch (int13) {
        case 1: {
            while ((int9 <= 2)) {
                string1 = "";
                string2 = "";
                int15 = -1;
                int16 = -1;
                string3 = "";
                int17 = 0;
                switch (int9) {
                    case 1: {
                        int15 = 14885;
                        int16 = -1;
                        stack(int14);
                        script21299();
                        int17 = [];
                        string1 = "Growth time";
                        string2 = script3382(-1, (int17 / 60), MODULO(int17, 60), -1, 1, 0);
                        string3 = "Default growth time excluding any disruptions from disease and other causes.";
                        break;
                    }
                    case 2: {
                        int15 = -1;
                        int16 = enum_getvalue(33, 33, 17713, int14);
                        string1 = "Produce";
                        if ((int16 != -1)) {
                            string2 = OC_NAME(int16);
                            int17 = item_getparam(int16, 101);
                            stack(int14);
                            stack(-1);
                            script21302();
                            int18 = [];
                            if (((int17 > 0) || (int18 > 0))) {
                                string2 = strconcat(string2, " (");
                                if ((int17 > 0)) {
                                    string2 = strconcat(string2, `${TOSTRING_LOCALISED((int17 / 10), 1)} harvest XP`);
                                };
                                if (((int17 > 0) && (int18 > 0))) {
                                    string2 = strconcat(string2, ", ");
                                };
                                if ((int18 > 0)) {
                                    string2 = strconcat(string2, `${TOSTRING_LOCALISED((int18 / 10), 1)} checking XP`);
                                };
                                string2 = strconcat(string2, ")");
                            };
                        } else {
                            int16 = int14;
                            string2 = "None";
                        };
                        break;
                    }
                };
                int4 = (int4 + int5);
                int6 = int3;
                int3 = script7132(int2, int3);
                int12 = ((int11 - 18) - (STRINGWIDTH(string1, 26 as fontmetrics) + 15));
                script7134(int2, string1, 26, 1, int4, (int10 + 18), int12, int3);
                if ((STRING_LENGTH(string3) > 0)) {
                    script3537(string3);
                };
                int7 = (int4 + CC_GETHEIGHT());
                int3 = (int3 + 1);
                if (((int15 != -1) || (int16 != -1))) {
                    CC_CREATE[1](int2, 5, int3);
                    if ((int15 != -1)) {
                        CC_SETGRAPHIC[1](int15);
                    } else {
                        CC_SETOBJECT_NONUM[1](int16, 0);
                    };
                    CC_SETSIZE[1](MIN(18, CC_GETHEIGHT()), MIN(18, CC_GETHEIGHT()), 0, 0);
                    CC_SETPOSITION[1](3, (((CC_GETHEIGHT() / 2) - (CC_GETHEIGHT[1]() / 2)) + CC_GETY()), 0, 0);
                };
                int3 = (int3 + 1);
                int12 = ((IF_GETWIDTH(int2) - 5) - (((int10 + 18) + STRINGWIDTH(string1, 26 as fontmetrics)) + 15));
                script7134(int2, string2, 26, int8, int4, 0, int12, int3);
                CC_SETPOSITION(((IF_GETWIDTH(int2) - 5) - CC_GETWIDTH()), int4, 0, 0);
                int7 = MAX(int7, (CC_GETY() + CC_GETHEIGHT()));
                int3 = (int3 + 1);
                script7133(0, (int4 - 1), IF_GETWIDTH(int2), ((int7 - int4) + 3), int2, int6);
                int4 = (int7 + int5);
                int9 = (int9 + 1);
            };
            break;
        }
    };
    if ((int4 == int5)) {
        int4 = 0;
    };
    IF_SETSIZE(IF_GETWIDTH(int2), int4, 0, 0, int2);
    stack(int4);
    return;
}