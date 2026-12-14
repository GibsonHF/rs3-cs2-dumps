//
function script21810(): void {
    var int1 = npc_getparam(int0, 2848);
    if (((((int1 == 1) || (int1 == 2)) || (int1 == 3)) || (int1 == 4))) {
        stack(1);
        return;
    } else if (((int1 == 21) && (npc_getparam(int0, 26) == 1))) {
        stack(1);
        return;
    };
    stack(0);
    return;
}