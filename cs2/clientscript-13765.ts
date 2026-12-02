//
function script13765(int0: number, int1: number): void {
    if ((script8292(2, -1) == 1)) {
        script13768();
    };
    if (((varbitplayer_21682 == 0) || (script2117() <= 0))) {
        IF_SETHIDE(true, comp(1430, 246));  // toplevel_v2_combat_bar:revolutions_highlight
        return;
    };
    IF_SETHIDE(false, comp(1430, 246));  // toplevel_v2_combat_bar:revolutions_highlight
    if ((int0 == 0)) {
        script13766(int0, int1);
    } else if ((int0 == 1)) {
        if ((script2117() <= (14 / 2))) {
            script13766(int0, int1);
        } else {
            script13767(int1);
        };
    };
    return;
}