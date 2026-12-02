//
function script13026(int0: number): void {
    script8808();
    switch (varclient_5917) {
        case 1: {
            varclient_5917 = 2;
            IF_SETGRAPHIC(29239 as graphic, int0);
            break;
        }
        case 2: {
            varclient_5917 = 0;
            IF_SETGRAPHIC(29235 as graphic, int0);
            break;
        }
        default: {
            varclient_5917 = 1;
            IF_SETGRAPHIC(29237 as graphic, int0);
            break;
        }
    };
    script3680(92798987, 92799000, 92798983, 92798995, 92798996, 92799002, 92798985);
    script3680(12255242, 12255255, 12255238, 12255257, 12255260, 12255253, 12255240);
    return;
}