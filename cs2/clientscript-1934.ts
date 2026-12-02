//
function script1934(): void {
    if ((((int0 < 1) || (int0 > 12)) || (varplayer_13848 == -1 as cs2enum))) {
        stack(-1);
        return;
    };
    var int1 = enum_getvalue(0, 73, varplayer_13848, (int0 - 1));
    if ((int1 == -1 as struct)) {
        stack(-1);
        return;
    };
    stack(script8247(int1));
    return;
}