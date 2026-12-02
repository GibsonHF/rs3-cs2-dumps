//
function script21546(): void {
    var int1 = varclient_8581;
    if ((script6431() == 1)) {
        return;
    };
    if (((int0 < 1) || (int0 > 21))) {
        return;
    };
    if ((int1 == int0)) {
        return;
    };
    if ((int1 > 0)) {
        script8820(1);
        stack(int1);
        stack(6);
        script21544();
    };
    stack(int0);
    script21543();
    var int2 = [];
    if ((int2 <= 0)) {
        return;
    };
    varclient_8581 = int0;
    if ((script8817(5, int2) == 1)) {
        stack(int0);
        stack(1);
        script21544();
    } else {
        varclient_8581 = 0;
    };
    return;
}