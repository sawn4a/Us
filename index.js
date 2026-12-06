
const { Client, GatewayIntentBits } = require("discord.js");

const {
  joinVoiceChannel
} = require("@discordjs/voice");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", async () => {
  console.log(`Logged in as ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(
      process.env.VOICE_CHANNEL_ID
    );

    if (!channel || !channel.isVoiceBased()) {
      throw new Error("Invalid voice channel ID");
    }

    const connection = joinVoiceChannel({
      channelId: channel.id,
      guildId: channel.guild.id,
      adapterCreator: channel.guild.voiceAdapterCreator,
      selfDeaf: true,
      selfMute: true
    });

    console.log("Joined voice channel!");
  } catch (error) {
    console.error(error);
  }
});

client.login(process.env.DISCORD_TOKEN);
