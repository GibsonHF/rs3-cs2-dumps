//
function script21481(): void {
    var int0 = 98304024;
    var int1 = 98304325;
    script21490();
    CC_DELETEALL(int0);
    CC_DELETEALL(int1);
    IF_SETSCROLLPOS(0, 0, int0);
    IF_SETONTIMER(callback(), int0);
    varclient_8566 = 1;
    varclient_8567 = 0;
    varclient_8568 = 10;
    varclient_8569 = 0;
    varclient_8570 = 0;
    varclient_8571 = -1;
    varclient_8572 = "";
    varclient_8573 = "";
    varclient_8574 = "";
    varclient_8576 = 0;
    stack(21482);
    stack(-2147483645);
    IF_SETONRESIZE("i", int0);
    IF_CALLONRESIZE(int0);
    return;
}