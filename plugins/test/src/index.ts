import { registerCommand } from "@vendetta/commands";
import { findByProps } from "@vendetta/metro";

const Clyde = findByProps("sendBotMessage");

let unregister: (() => void) | undefined;

export default {
    onLoad() {
        unregister = registerCommand({
            name: "test",
            displayName: "test",
            description: "Replies with an ephemeral \"test\"",
            displayDescription: "Replies with an ephemeral \"test\"",
            options: [],
            // @ts-ignore
            applicationId: "-1",
            // @ts-ignore
            inputType: 1,
            // @ts-ignore
            type: 1,
            execute(_args: any, ctx: any) {
                // sendBotMessage posts a local-only (ephemeral) message
                Clyde.sendBotMessage(ctx.channel.id, "test");
            },
        });
    },
    onUnload() {
        unregister?.();
        unregister = undefined;
    },
};
