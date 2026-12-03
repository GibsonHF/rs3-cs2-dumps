//[clientscript,lobbyscreen_pvp_warning]
function script3091(int0: number): void {
    varclient_547 = int0;
    IF_SETHIDE(true, comp(906, 102));  // lobbyscreen:beta_save_container
    if ((varclient_547 == 1)) {
        script3062(59375698);
    };
    return;
}