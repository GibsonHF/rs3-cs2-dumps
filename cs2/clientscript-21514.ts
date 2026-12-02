//
function script21514(): void {
    switch (int0) {
        case 0: {
            stack("");
            return;
        }
        case 1: {
            stack("REQ");
            return;
        }
        case 2: {
            stack("SUG");
            return;
        }
        case 3: {
            stack("SEEN");
            return;
        }
        case 4: {
            stack("CYCL");
            return;
        }
        case 5: {
            stack("OLD");
            return;
        }
    };
    stack("REQ");
    return;
}