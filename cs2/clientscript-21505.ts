//
function script21505(): void {
    var int1 = int0;
    var int2 = -1;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var string1 = "";
    var string2 = "";
    if ((int1 == -1)) {
        stack(-1);
        stack(0);
        stack(0);
        stack(0);
        return;
    };
    int8 = quest_getparam(int1, 1345);
    string1 = `|${inttostring(int8, 10)}|`;
    while ((int3 < STRING_LENGTH(string0))) {
        stack(string0);
        stack(int3);
        script21502();
        int5 = [];
        if ((int5 < 0)) {
            stack(-1);
            stack(0);
            stack(int4);
            stack(0);
            return;
        };
        stack(int1);
        stack(int5);
        script21503();
        [int2, int7] = [];
        if ((int2 == -1)) {
            stack(-1);
            stack(0);
            stack(int4);
            stack(0);
            return;
        };
        int4 = (int4 + 1);
        int6 = int7;
        int8 = quest_getparam(int2, 1345);
        string2 = `|${inttostring(int8, 10)}|`;
        if ((STRING_INDEXOF_STRING(string1, string2, 0) != -1)) {
            stack(int2);
            stack(3);
            stack(int4);
            stack(1);
            return;
        };
        string1 = strconcat(string1, string2);
        int1 = int2;
        int3 = (int3 + 1);
    };
    stack(int1);
    stack(int6);
    stack(int4);
    stack(0);
    return;
}