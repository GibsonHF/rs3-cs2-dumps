//
function script21507(): void {
    var int8 = 0;
    var int9 = 0;
    var int10 = 1;
    var int11 = -1;
    var int12 = 0;
    var int13 = -1;
    var int14 = -1;
    var string1 = "";
    var string2 = "";
    if ((int1 == -1)) {
        stack(int5);
        stack(int7);
        return;
    };
    if ((int2 > 0)) {
        int12 = quest_getparam(int1, 1345);
        string1 = `|${inttostring(int12, 10)}|`;
        if ((STRING_INDEXOF_STRING(string0, string1, 0) != -1)) {
            stack(int0);
            stack(int7);
            stack(int1);
            stack(int2);
            stack(3);
            stack(int4);
            stack(int5);
            stack(int6);
            script21508();
            var int5 = [];
            stack(int5);
            stack((int7 + 1));
            return;
        };
        string2 = strconcat(string0, string1);
    } else {
        int12 = quest_getparam(int1, 1345);
        string2 = `|${inttostring(int12, 10)}|`;
    };
    if ((int2 > 18)) {
        var int3 = 4;
    };
    stack(int0);
    stack(int7);
    stack(int1);
    stack(int2);
    stack(int3);
    stack(int4);
    stack(int5);
    stack(int6);
    script21508();
    int5 = [];
    var int7 = (int7 + 1);
    if ((int2 >= 18)) {
        stack(int5);
        stack(int7);
        return;
    };
    int8 = QUEST_QUESTREQ_COUNT(int1);
    while ((int9 < int8)) {
        int13 = QUEST_QUESTREQ(int1, int9);
        if (((int13 != -1) && (quest_getparam(int13, 9462) == 0))) {
            stack(int0);
            stack(int13);
            stack((int2 + 1));
            stack(1);
            stack(int4);
            stack(int5);
            stack(int6);
            stack(int7);
            stack(string2);
            script21507();
            [int5, int7] = [];
        };
        int9 = (int9 + 1);
    };
    while ((int10 <= 12)) {
        stack(int1);
        stack(int10);
        script21512();
        int11 = [];
        if ((int11 > 0)) {
            int14 = enum_getvalue(0, 3, 2252, int11);
            if (((int14 != -1) && (quest_getparam(int14, 9462) == 0))) {
                stack(int0);
                stack(int14);
                stack((int2 + 1));
                stack(2);
                stack(int4);
                stack(int5);
                stack(int6);
                stack(int7);
                stack(string2);
                script21507();
                [int5, int7] = [];
            };
        };
        int10 = (int10 + 1);
    };
    stack(int5);
    stack(int7);
    return;
}