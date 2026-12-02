//
function script21498(): void {
    var string0 = varclient_8574;
    var string1 = `|${inttostring(int0, 10)}:`;
    var int1 = STRING_INDEXOF_STRING(string0, string1, 0);
    var int2 = 0;
    if ((int1 == -1)) {
        stack(-1);
        return;
    };
    int1 = (int1 + STRING_LENGTH(string1));
    int2 = STRING_INDEXOF_STRING(string0, "|", int1);
    if ((int2 == -1)) {
        stack(-1);
        return;
    };
    stack(SUBSTRING(string0, int1, int2));
    script21496();
    return;
}