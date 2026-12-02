//
function script21785(): void {
    if ((varbitclient_35134 != 0)) {
        IF_SETONTIMER(callback(), comp(1843, 263));  // mtxmgt_store:preview_bg_layer
        return;
    };
    script21784();
    if (BRANCH_EQUALS(0)) {
        stack(21785);
        IF_SETONTIMER("", 120783111);
        return;
    };
    IF_SETONTIMER(callback(), comp(1843, 263));  // mtxmgt_store:preview_bg_layer
    script13163();
    script13182();
    if ((IF_FIND(comp(1843, 261)) == 1)) {  // mtxmgt_store:ragdolls_scrollsize_layer
        script13172(CC_GETSCROLLWIDTH(), 1);
    };
    script13177();
    return;
}