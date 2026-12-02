//
function script21457(): void {
    var int0 = 0;
    var int1 = STRING_LENGTH(string0);
    while ((int0 < int1)) {
        if ((STRING_INDEXOF_STRING(string0, "<br>", int0) == int0)) {
            int0 = (int0 + 4);
        };
        stack(SUBSTRING(string0, int0, int1));
        return;
    };
    stack(SUBSTRING(string0, int0, int1));
    return;
}