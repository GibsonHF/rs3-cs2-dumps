//
function script1969(int0: number): void {
    if (((int1 < 1) || (int1 > 12))) {
        return;
    };
    var string0 = "Reserved for Auto Revolution.<br>Switch to Revolution mode in combat settings to edit your primary action bar.";
    IF_SETHIDE(true, int0);
    CC_CREATE(int0, 5, 0);
    CC_SETPOSITION(0, 0, 1, 1);
    CC_SETSIZE(30, 30, 0, 0);
    CC_SETGRAPHIC(3506 as graphic);
    CC_SETTRANS(128);
    CC_SETNOCLICKTHROUGH(false);
    CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
    CC_SETONMOUSELEAVE(callback(script8805));
    stack(int0);
    script2001(int1);
    return;
}