//
function script21774(): void {
    var int4 = -1;
    var int5 = 0;
    var int6 = 0;
    var int7 = STRING_LENGTH(string0);
    var int8 = ((4 + 16) + 4);
    var int9 = 0;
    var string1 = "";
    [int4, int1] = script14749(int0, 0, int1, int3, 0);
    stack(int0);
    stack(4);
    stack(int1);
    stack((int2 - (2 * 4)));
    stack("Requirements:");
    script21775();
    int1 = [];
    while ((int5 < int7)) {
        int6 = STRING_INDEXOF_STRING(string0, "<br>", int5);
        if ((int6 == -1)) {
            int6 = int7;
        };
        string1 = SUBSTRING(string0, int5, int6);
        if ((STRING_LENGTH(string1) > 0)) {
            int9 = int1;
            script4512(int0, 16, 16, 4, int1, 21342);
            stack(int0);
            stack(int8);
            stack(int1);
            stack(((int2 - int8) - 4));
            stack(string1);
            script21775();
            int1 = [];
            int1 = MAX(int1, ((int9 + 16) + 2));
        };
        int5 = (int6 + 4);
    };
    stack(script14750(int0, int4, int1, 0));
    return;
}