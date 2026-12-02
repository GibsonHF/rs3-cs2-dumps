//
function script18864(int0: number): string {
    var int1 = -1;
    var int2 = -1;
    var int3 = -1;
    [int1, int2, int3] = DATE_RUNEDAY_TODATE(int0);
    stack(int1);
    stack(0);
    script21266();
    return ` ${enum_getvalue(0, 36, 10036, int2)}`;
}