//
function script21500(): void {
    var int1 = 0;
    var string1 = "";
    var string2 = "";
    if ((int0 == -1)) {
        stack(0);
        return;
    };
    if ((STRING_LENGTH(string0) == 0)) {
        stack(0);
        return;
    };
    int1 = quest_getparam(int0, 1345);
    string1 = LOWERCASE(enum_getvalue(0, 36, 6009 as cs2enum, int1));
    string2 = LOWERCASE(script2103(int0));
    if ((STRING_INDEXOF_STRING(string1, string0, 0) != -1)) {
        stack(1);
        return;
    };
    if ((STRING_INDEXOF_STRING(string2, string0, 0) != -1)) {
        stack(1);
        return;
    };
    stack(0);
    return;
}