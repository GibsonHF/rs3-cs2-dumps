//[proc,lobbyscreen_input_close]
function script3017(): void {
    script3018();
    IF_SETHIDE(true, comp(906, 100));  // lobbyscreen:input
    switch (varclient_4270) {
        case 4: {
            script3161(1);
            break;
        }
        case 3: {
            script4556(1);
            break;
        }
    };
    return;
}