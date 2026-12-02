//
function script18852(): string {
    var int0 = script15113();
    var int1 = -1;
    var int2 = -1;
    var int3 = -1;
    [int1, int2, int3] = DATE_RUNEDAY_TODATE(int0);
    stack(script15112(int0));
    stack(" ");
    stack(int1);
    stack(0);
    script21266();
    return ` ${enum_getvalue(0, 36, 10036, int2)} ${inttostring(int3, 10)}`;
}