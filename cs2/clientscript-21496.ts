//
function script21496(): void {
    var int0 = 0;
    var int1 = 0;
    var int2 = 0;
    while ((int0 < STRING_LENGTH(string0))) {
        int2 = STRING_INDEXOF_STRING("0123456789", SUBSTRING(string0, int0, (int0 + 1)), 0);
        if ((int2 < 0)) {
            stack(int1);
            return;
        };
        int1 = ((int1 * 10) + int2);
        int0 = (int0 + 1);
    };
    stack(int1);
    return;
}