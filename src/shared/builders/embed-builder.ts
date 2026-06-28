import {
	ColorResolvable,
	Colors,
	EmbedBuilder,
	GuildBan,
	GuildMember,
	Message,
	User,
} from 'discord.js';

type BaseEmbedParams = {
	user?: User | GuildMember;
	title?: string;
	timestamp?: boolean;
};

class BotEmbedBuilder {
	private normalizeContent(content: string) {
		if (!content || content.trim().length === 0) {
			return '*No content*';
		}

		return content.length > 1024 ? `${content.slice(0, 1021)}...` : content;
	}

	private createBase(color: ColorResolvable, params: BaseEmbedParams) {
		const { user, title, timestamp } = params;

		const embed = new EmbedBuilder();

		embed.setColor(color);

		if (title) {
			embed.setTitle(title);
		}

		if (user) {
			embed.setAuthor({
				name: user.displayName,
				iconURL: user.displayAvatarURL(),
			});
		}

		if (timestamp) {
			embed.setTimestamp();
		}

		return embed;
	}

	private createNewContentField(message: Message) {
		return [
			{
				name: 'New content:',
				value: this.normalizeContent(message.content),
				inline: false,
			},
			{
				name: 'Message:',
				value: `[Go to message](${message.url})`,
				inline: false,
			},

			{ name: 'User Mention:', value: `<@${message.author.id}>`, inline: true },
		];
	}

	private createDeleteContentField(message: Message) {
		return [
			{
				name: 'Deleted content:',
				value: this.normalizeContent(message.content),
				inline: false,
			},
			{
				name: 'Channel:',
				value: `[Go to channel](https://discord.com/channels/${message.guildId}/${message.channel.id})`,
				inline: false,
			},
			{ name: 'User Mention:', value: `<@${message.author.id}>`, inline: true },
		];
	}

	private createEditContentFields(before: Message, after: Message) {
		return [
			{
				name: 'Content Before:',
				value: this.normalizeContent(before.content),
				inline: false,
			},
			{
				name: 'Content After:',
				value: this.normalizeContent(after.content),
				inline: false,
			},
			{
				name: 'Message:',
				value: `[Go to message](${after.url})`,
				inline: false,
			},
			{ name: 'User Mention:', value: `<@${after.author.id}>`, inline: true },
		];
	}

	private createJoinContentField(member: GuildMember) {
		return [
			{ name: 'User ID:', value: member.user.id, inline: false },
			{ name: 'User Mention:', value: `<@${member.user.id}>`, inline: false },
			{
				name: 'Account Created At',
				value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:F>`,
				inline: false,
			},
		];
	}

	private createLeaveContentField(member: GuildMember) {
		return [
			{ name: 'User ID:', value: member.user.id, inline: false },
			{ name: 'User Mention:', value: `<@${member.user.id}>`, inline: false },
		];
	}

	private createBanContentField(ban: GuildBan) {
		return [
			{
				name: 'Reason:',
				value: ban.reason ?? '*No reason provided*',
				inline: false,
			},
			{ name: 'User ID:', value: ban.user.id, inline: false },
			{ name: 'User Mention:', value: `<@${ban.user.id}>`, inline: false },
		];
	}

	private createVerifyMessageField() {
		return [
			{
				name: 'How to verify:',
				value:
					'1. Press the button below.\n' +
					'2. Fill out the verification form.\n' +
					'3. Submit your application and wait for a response.',
				inline: false,
			},
			{
				name: 'Requirements:',
				value:
					'1. Use English only.\n' +
					'2. Fill in all fields honestly.\n' +
					'3. Make sure your answers are clear and readable.',
				inline: false,
			},
			{
				name: 'Need help?',
				value:
					'If the form does not open or you made a mistake, please use report_problems channel to report it.',
				inline: false,
			},
		];
	}

	private createVerifyRespondField(
		user: User,
		age: string,
		reason: string,
		howFound: string,
	) {
		return [
			{ name: 'User Mention:', value: `<@${user.id}>`, inline: false },
			{ name: 'Age:', value: age, inline: false },
			{
				name: 'Where did you find this server?',
				value: this.normalizeContent(howFound),
				inline: false,
			},
			{
				name: 'Why do you want to join?',
				value: this.normalizeContent(reason),
				inline: false,
			},
			{
				name: 'Account Created At:',
				value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`,
				inline: false,
			},
		];
	}

	createNewMessage(message: Message): EmbedBuilder {
		return this.createBase(Colors.Green, {
			user: message.author,
			timestamp: true,
		}).addFields([...this.createNewContentField(message)]);
	}

	createDeleteMessage(message: Message): EmbedBuilder {
		return this.createBase(Colors.Red, {
			user: message.author,
			timestamp: true,
		}).addFields([...this.createDeleteContentField(message)]);
	}

	createEditMessage(before: Message, after: Message): EmbedBuilder {
		return this.createBase(Colors.Yellow, {
			user: before.author,
			timestamp: true,
		}).addFields([...this.createEditContentFields(before, after)]);
	}

	createJoin(member: GuildMember): EmbedBuilder {
		return this.createBase(Colors.Green, {
			user: member,
			timestamp: true,
		}).addFields([...this.createJoinContentField(member)]);
	}

	createLeave(member: GuildMember): EmbedBuilder {
		return this.createBase(Colors.Red, {
			user: member,
			timestamp: true,
		}).addFields([...this.createLeaveContentField(member)]);
	}

	createBan(ban: GuildBan): EmbedBuilder {
		return this.createBase(Colors.Red, {
			user: ban.user,
			timestamp: true,
		}).addFields([...this.createBanContentField(ban)]);
	}

	createVerificationMessage(): EmbedBuilder {
		return this.createBase(Colors.Purple, {
			title: 'Verification',
			timestamp: false,
		}).addFields([...this.createVerifyMessageField()]);
	}

	createVerifyRespond(
		user: User,
		age: string,
		reason: string,
		howFound: string,
	): EmbedBuilder {
		return this.createBase(Colors.Aqua, { user, timestamp: true }).addFields([
			...this.createVerifyRespondField(user, age, reason, howFound),
		]);
	}

	createArtist(user: GuildMember): EmbedBuilder {
		return this.createBase(Colors.Blurple, { user, timestamp: false })
			.addFields([
				{
					name: 'Welcome:',
					value: `Welcome in ${user.displayName}'s gallery!\nHere you can find his artworks`,
					inline: false,
				},
			])
			.setThumbnail(user.displayAvatarURL());
	}
}

export const botEmbedBuilder = new BotEmbedBuilder();
