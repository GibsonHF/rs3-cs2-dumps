//
function script21523(): void {
    var int2 = script8403(int1);
    var int3 = script8404(int1);
    CC_CREATE(int0, 4, 104);
    CC_SETSIZE(1, 1, 0, 0);
    CC_SETPOSITION(int2, int3, 0, 0);
    stack(21524);
    stack(int0);
    stack(int1);
    stack(IF_GETSCROLLX(int1));
    stack(IF_GETSCROLLY(int1));
    stack(int2);
    stack(int3);
    CC_SETONDRAG("iiiiii");
    CC_SETDRAGGABLE(int1, -1);
    CC_DRAGPICKUP(0, 0);
    FORCE_INTERFACE_DRAG();
    return;
}