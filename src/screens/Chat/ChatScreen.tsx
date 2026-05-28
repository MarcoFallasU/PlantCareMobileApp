import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { userService } from "@/api/services/userService";
import { useChatContext } from "@/context/chatContext";
import { ChatMessage } from "@/model/chat.types";
import { useAppTheme } from "@/theme/designSystem";
import { useChatStyles } from "./ChatScreenStyles";

const CURRENT_USER_ID = "user-1";

function formatHour(timestamp: string): string {
  try {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

export default function ChatScreen() {
  const theme  = useAppTheme();
  const s      = useChatStyles(theme);
  const insets = useSafeAreaInsets();
  const { colors } = theme;

  const {
    groupMessages,
    currentUser,
    onlineUsers,
    connectionState,
    sendGroupMessage,
    joinChat,
    leaveChat,
    isLoadingSession,
  } = useChatContext();

  const [message,    setMessage]    = useState("");
  const [nickname,   setNickname]   = useState("");
  const [inputError, setInputError] = useState("");
  const [joining,    setJoining]    = useState(false);

  const scrollRef = useRef<ScrollView>(null);
  const showModal = !isLoadingSession && !currentUser;

  useEffect(() => {
    userService
      .getById(CURRENT_USER_ID)
      .then((user) => setNickname(user.apodo ?? user.nombre ?? ""))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (groupMessages.length > 0) {
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [groupMessages]);

  const handleJoin = async () => {
    const trimmed = nickname.trim();
    if (!trimmed) {
      setInputError("El apodo no puede estar vacío");
      return;
    }
    setInputError("");
    setJoining(true);
    try {
      await joinChat(trimmed);
    } catch {
      setInputError("No se pudo conectar. Intentá de nuevo.");
    } finally {
      setJoining(false);
    }
  };

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    sendGroupMessage(trimmed);
    setMessage("");
  };

  const isIncoming = (msg: ChatMessage) =>
    msg.sender_id !== currentUser?.id;

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View style={s.joinOverlay}>
          <View style={s.joinCardWrapper}>
            <View style={s.joinCardShadow} />
            <View style={s.joinCard}>
              <Text style={s.joinTitle}>Unirse al chat</Text>
              <Text style={s.joinSubtitle}>
                Tu apodo fue cargado desde tu perfil. Podés modificarlo antes de entrar.
              </Text>

              <TextInput
                style={[s.joinInput, !!inputError && s.joinInputError]}
                value={nickname}
                onChangeText={(v) => {
                  setNickname(v);
                  setInputError("");
                }}
                placeholder="Tu apodo"
                placeholderTextColor={colors.textSecondary}
                autoCapitalize="none"
                autoCorrect={false}
              />

              {!!inputError && (
                <Text style={s.joinError}>{inputError}</Text>
              )}

              <View style={s.joinBtnWrapper}>
                <View style={s.joinBtnShadow} />
                <TouchableOpacity
                  style={[s.joinBtn, joining && s.joinBtnDisabled]}
                  onPress={handleJoin}
                  disabled={joining}
                  activeOpacity={0.8}
                >
                  <Text style={s.joinBtnText}>
                    {joining ? "Conectando..." : "Entrar al chat"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      <View style={[s.header, { paddingTop: spacing(theme) }]}>
        <View style={s.headerAccentBar} />
        <View style={s.headerAvatar}>
          <Text style={s.headerAvatarText}>P</Text>
        </View>
        <View style={s.headerInfo}>
          <Text style={s.headerTitle}>Grupo de Plantas</Text>
          <Text style={s.headerSubtitle}>
            {onlineUsers.length} usuario{onlineUsers.length !== 1 ? "s" : ""} conectado{onlineUsers.length !== 1 ? "s" : ""}
          </Text>
        </View>
        <TouchableOpacity
          style={s.leaveBtn}
          onPress={leaveChat}
          activeOpacity={0.7}
        >
          <Text style={s.leaveBtnText}>Salir</Text>
        </TouchableOpacity>
      </View>

      {connectionState === "connecting" || connectionState === "disconnected" ? (
        <View style={s.connectionBanner}>
          <Text style={s.connectionBannerText}>
            {connectionState === "connecting" ? "Conectando..." : "Reconectando..."}
          </Text>
        </View>
      ) : null}

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          ref={scrollRef}
          style={s.messagesList}
          contentContainerStyle={s.messagesContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: false })
          }
        >
          <Text style={s.dayLabel}>Hoy</Text>

          {groupMessages.map((msg) => {
            const incoming = isIncoming(msg);
            return (
              <View
                key={msg.id}
                style={[
                  s.messageRow,
                  incoming ? s.incomingRow : s.outgoingRow,
                ]}
              >
                <View style={s.bubbleWrapper}>
                  <View style={s.bubbleShadow} />
                  <View
                    style={[
                      s.bubble,
                      incoming ? s.incomingBubble : s.outgoingBubble,
                    ]}
                  >
                    {incoming && (
                      <Text style={s.senderName}>{msg.sender_nickname}</Text>
                    )}
                    <Text
                      style={[
                        s.messageText,
                        !incoming && s.messageTextOutgoing,
                      ]}
                    >
                      {msg.content}
                    </Text>
                    <Text
                      style={[
                        s.messageTime,
                        !incoming && s.messageTimeOutgoing,
                      ]}
                    >
                      {formatHour(msg.timestamp)}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>

        <View style={s.composerWrapper}>
          <View style={s.composerRow}>
            <TextInput
              style={s.composerInput}
              value={message}
              onChangeText={setMessage}
              placeholder="Escribí un mensaje..."
              placeholderTextColor={colors.textSecondary}
              multiline
              scrollEnabled
            />
            <TouchableOpacity
              style={[
                s.sendBtn,
                !message.trim() && s.sendBtnDisabled,
              ]}
              onPress={handleSend}
              disabled={!message.trim()}
              activeOpacity={0.8}
            >
              <Feather name="send" size={16} color={colors.textOnPrimary} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function spacing(theme: ReturnType<typeof useAppTheme>) {
  return theme.spacing.md;
}