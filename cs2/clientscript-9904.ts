//
function script9904(): void {
    IF_SETONOP(callback(script8146, 29), comp(279, 12));  // mobile_ribbon_left:drops_wrapper
    IF_SETOPBASE("Drops", comp(279, 12));  // mobile_ribbon_left:drops_wrapper
    stack(script9060());
    script9292();
    IF_SETONCHATTRANSMIT(callback(script2703), 18284551);
    script10162();
    script13892();
    var int0 = 18284559;
    if ((varplayer_11334 > 0)) {
        script14933(int0, IF_GETNEXTSUBID(int0), 0, 0, IF_GETWIDTH(int0), IF_GETHEIGHT(int0), dbrow_getfield(7882 as dbrow, 409776, 0));
    };
    return;
}