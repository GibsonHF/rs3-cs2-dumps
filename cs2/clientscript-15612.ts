//
function script15612(): void {
    var int0 = script13749();
    if ((int0 == 1)) {
        IF_SETHIDE(true, comp(906, 30));  // lobbyscreen:tab_backing
        IF_SETHIDE(false, comp(906, 108));  // lobbyscreen:tab_m1
    } else {
        IF_SETHIDE(false, comp(906, 30));  // lobbyscreen:tab_backing
        IF_SETHIDE(true, comp(906, 108));  // lobbyscreen:tab_m1
    };
    IF_SETHIDE(true, comp(906, 43));  // lobbyscreen:content_container
    script15613(59375648, 59375725, "Updates", 0, int0, 12766, 12767);
    script15613(59375649, 59375726, "World", 1, int0, 12768, 12769);
    script15613(59375650, 59375727, "Friends", 2, int0, 18727, 18727);
    script15613(59375651, -1, "Friends Chat", 3, int0, 20976, 20976);
    script15613(59375652, -1, "Clan Chat", 4, int0, 20978, 20978);
    script15613(59375653, -1, "Options", 5, 0, -1, -1);
    return;
}