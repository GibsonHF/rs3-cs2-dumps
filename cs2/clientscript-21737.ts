//
function script21737(): void {
    var int0 = 0;
    if (((IF_FIND(comp(1661, 3)) == 0) || (IF_FIND(comp(1661, 2)) == 0))) {
        return;
    };
    script21738();
    if ((IF_HASSUB(comp(1661, 2)) == 0)) {
        CC_DELETEALL(comp(1661, 3));
        IF_SETHIDE(true, comp(1661, 3));
        script21738();
        return;
    };
    if ((CC_FIND(comp(1661, 3), 0) == 0)) {
        script8331(17);
    } else {
        script8332(17);
    };
    script21738();
    if (((CC_FIND(comp(1661, 3), 0) == 1) && (CC_GETHIDE() == 0))) {
        int0 = 1;
    };
    if (((CC_FIND(comp(1661, 3), 8) == 1) && (CC_GETHIDE() == 0))) {
        int0 = 1;
    };
    if ((int0 == 1)) {
        IF_SETHIDE(false, comp(1661, 3));
    } else {
        IF_SETHIDE(true, comp(1661, 3));
    };
    return;
}