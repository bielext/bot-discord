const { 
    Client, 
    GatewayIntentBits, 
    ActionRowBuilder, 
    ButtonBuilder, 
    ButtonStyle, 
    Events, 
    ChannelType, 
    PermissionsBitField,
    EmbedBuilder 
} = require('discord.js');

require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`🔥 Bot online como ${client.user.tag}`);
});


// ================= PAINEL =================
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content === '!painel') {

        const embed = new EmbedBuilder()
        .setTitle('🛒 | Compras Highlight Store')
        .setDescription(
`# 🛒 Compre Highlights Profissionais
### Clique no botão abaixo!

━━━━━━━━━━━━━━━━━━━━━━

> 👋 Olá, seja bem-vindo à nossa loja!

━━━━━━━━━━━━━━━━━━━━━━

📌 **LEIA:**
> 🔺 Não abra ticket sem certeza da compra  
> 🔺 Leia os termos antes de comprar  
> 🔺 Prazo de entrega: **até 48h**

━━━━━━━━━━━━━━━━━━━━━━

⚠️ **AVISO:**
> ❌ Não aceitamos INTER e PICPAY  

━━━━━━━━━━━━━━━━━━━━━━`
        )
        .setColor(0x8B0000)
        .setImage('https://media.discordapp.net/attachments/1352953293176832033/1497777524380532866/image.png')
        .setFooter({ text: '© 2026 Highlight Store' });

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('comprar')
                .setLabel('🛒 Comprar Highlight')
                .setStyle(ButtonStyle.Danger),

            new ButtonBuilder()
                .setCustomId('suporte')
                .setLabel('🆘 Suporte')
                .setStyle(ButtonStyle.Secondary),

            new ButtonBuilder()
                .setCustomId('duvida')
                .setLabel('❓ Dúvida')
                .setStyle(ButtonStyle.Secondary)
        );

        message.channel.send({
            embeds: [embed],
            components: [row]
        });
    }
});


// ================= TICKETS =================
client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isButton()) return;

    const tipo = interaction.customId;

    if (['comprar', 'suporte', 'duvida'].includes(tipo)) {

        const canal = await interaction.guild.channels.create({
            name: `ticket-${interaction.user.username}`,
            type: ChannelType.GuildText,
            permissionOverwrites: [
                {
                    id: interaction.guild.id,
                    deny: [PermissionsBitField.Flags.ViewChannel]
                },
                {
                    id: interaction.user.id,
                    allow: [PermissionsBitField.Flags.ViewChannel]
                }
            ]
        });

        const embed = new EmbedBuilder()
            .setTitle('🎫 Ticket aberto')
            .setDescription(`Tipo: **${tipo}**\nDescreva seu pedido!`)
            .setColor(0x8B0000);

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('fechar')
                .setLabel('🔒 Fechar Ticket')
                .setStyle(ButtonStyle.Danger)
        );

        canal.send({
            content: `<@${interaction.user.id}>`,
            embeds: [embed],
            components: [row]
        });

        interaction.reply({
            content: `✅ Ticket criado: ${canal}`,
            ephemeral: true
        });
    }

    if (interaction.customId === 'fechar') {
        await interaction.reply({ content: '🔒 Fechando ticket...', ephemeral: true });
        setTimeout(() => {
            interaction.channel.delete();
        }, 2000);
    }
});

client.login(process.env.TOKEN);