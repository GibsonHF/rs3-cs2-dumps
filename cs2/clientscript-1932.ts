//
function script1932(): void {
    if ((script1931() == 0)) {
        stack(varbitplayer_38639);
        return;
    };
    if ((varplayer_13848 == -1)) {
        stack(0);
        return;
    };
    var int0 = MIN(12, 14);
    while ((int0 > 0)) {
        if ((enum_getvalue(0, 73, varplayer_13848, (int0 - 1)) != -1)) {
            stack(int0);
            return;
        };
        int0 = (int0 - 1);
    };
    stack(0);
    return;
}