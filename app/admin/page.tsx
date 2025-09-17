"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAdmin, type Report } from "@/contexts/admin-context"
import { useAuth } from "@/contexts/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, Flag, Users, AlertTriangle, CheckCircle, XCircle, Eye } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale/pt-BR"

export default function AdminPage() {
  const { user } = useAuth()
  const { userRole, reports, userActions, reviewReport, performUserAction, canPerformAction } = useAdmin()
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [resolution, setResolution] = useState("")
  const [actionUserId, setActionUserId] = useState("")
  const [actionUserName, setActionUserName] = useState("")
  const [actionType, setActionType] = useState("")
  const [actionReason, setActionReason] = useState("")
  const [actionDuration, setActionDuration] = useState("")

  if (!user || !canPerformAction("review_reports")) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="text-center py-12">
              <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Acesso Negado</h3>
              <p className="text-muted-foreground">Você não tem permissão para acessar esta área.</p>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  const pendingReports = reports.filter((r) => r.status === "pending")
  const reviewedReports = reports.filter((r) => r.status !== "pending")

  const handleReviewReport = (reportId: string, status: "resolved" | "dismissed") => {
    if (!resolution.trim()) return
    reviewReport(reportId, status, resolution.trim())
    setSelectedReport(null)
    setResolution("")
  }

  const handleUserAction = () => {
    if (!actionUserId || !actionUserName || !actionType || !actionReason.trim()) return

    performUserAction({
      userId: actionUserId,
      userName: actionUserName,
      action: actionType as any,
      reason: actionReason.trim(),
      duration: actionDuration ? Number.parseInt(actionDuration) : undefined,
      performedBy: user.id,
    })

    setActionUserId("")
    setActionUserName("")
    setActionType("")
    setActionReason("")
    setActionDuration("")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "resolved":
        return "bg-green-500"
      case "dismissed":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getCategoryLabel = (category: string) => {
    const labels = {
      inappropriate_content: "Conteúdo inadequado",
      spam: "Spam",
      harassment: "Assédio",
      fake_profile: "Perfil falso",
      other: "Outro",
    }
    return labels[category as keyof typeof labels] || category
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              Painel Administrativo
            </h1>
            <p className="text-muted-foreground">Gerencie denúncias e modere a comunidade - Nível: {userRole}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Denúncias Pendentes</p>
                    <p className="text-2xl font-bold">{pendingReports.length}</p>
                  </div>
                  <Flag className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total de Denúncias</p>
                    <p className="text-2xl font-bold">{reports.length}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Ações Realizadas</p>
                    <p className="text-2xl font-bold">{userActions.length}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Resolvidas</p>
                    <p className="text-2xl font-bold">{reports.filter((r) => r.status === "resolved").length}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="reports" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="reports">Denúncias</TabsTrigger>
              <TabsTrigger value="actions">Ações de Usuário</TabsTrigger>
              <TabsTrigger value="moderation">Moderação</TabsTrigger>
            </TabsList>

            <TabsContent value="reports" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Denúncias</h2>
                <Badge variant="outline">{pendingReports.length} pendentes</Badge>
              </div>

              {reports.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Flag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Nenhuma denúncia</h3>
                    <p className="text-muted-foreground">Não há denúncias para revisar no momento.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {reports.map((report) => (
                    <Card key={report.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <CardTitle className="text-lg">
                                {report.targetType === "user"
                                  ? "Usuário"
                                  : report.targetType === "book"
                                    ? "Livro"
                                    : "Mensagem"}
                                : {report.targetName}
                              </CardTitle>
                              <Badge className={`${getStatusColor(report.status)} text-white`}>
                                {report.status === "pending"
                                  ? "Pendente"
                                  : report.status === "resolved"
                                    ? "Resolvida"
                                    : "Descartada"}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              Categoria: {getCategoryLabel(report.category)}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Por: {report.reporterName} •{" "}
                              {format(report.createdAt, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                            </p>
                          </div>
                          {report.status === "pending" && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button size="sm" onClick={() => setSelectedReport(report)}>
                                  <Eye className="h-4 w-4 mr-1" />
                                  Revisar
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Revisar Denúncia</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="p-4 bg-muted/50 rounded-lg">
                                    <h4 className="font-medium mb-2">Detalhes da Denúncia</h4>
                                    <p className="text-sm mb-2">
                                      <strong>Alvo:</strong> {report.targetName}
                                    </p>
                                    <p className="text-sm mb-2">
                                      <strong>Categoria:</strong> {getCategoryLabel(report.category)}
                                    </p>
                                    <p className="text-sm">
                                      <strong>Descrição:</strong> {report.description}
                                    </p>
                                  </div>

                                  <div>
                                    <Label htmlFor="resolution">Resolução</Label>
                                    <Textarea
                                      id="resolution"
                                      value={resolution}
                                      onChange={(e) => setResolution(e.target.value)}
                                      placeholder="Descreva a ação tomada ou motivo do descarte..."
                                      className="mt-2"
                                      rows={3}
                                    />
                                  </div>

                                  <div className="flex gap-3">
                                    <Button
                                      onClick={() => handleReviewReport(report.id, "resolved")}
                                      disabled={!resolution.trim()}
                                      className="flex-1 bg-green-500 hover:bg-green-600"
                                    >
                                      <CheckCircle className="h-4 w-4 mr-1" />
                                      Resolver
                                    </Button>
                                    <Button
                                      onClick={() => handleReviewReport(report.id, "dismissed")}
                                      disabled={!resolution.trim()}
                                      variant="outline"
                                      className="flex-1"
                                    >
                                      <XCircle className="h-4 w-4 mr-1" />
                                      Descartar
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{report.description}</p>
                        {report.resolution && (
                          <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm">
                              <strong>Resolução:</strong> {report.resolution}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="actions" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Ações de Usuário</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>Nova Ação</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Aplicar Ação de Moderação</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="userId">ID do Usuário</Label>
                          <Input
                            id="userId"
                            value={actionUserId}
                            onChange={(e) => setActionUserId(e.target.value)}
                            placeholder="ID do usuário"
                          />
                        </div>
                        <div>
                          <Label htmlFor="userName">Nome do Usuário</Label>
                          <Input
                            id="userName"
                            value={actionUserName}
                            onChange={(e) => setActionUserName(e.target.value)}
                            placeholder="Nome do usuário"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="actionType">Tipo de Ação</Label>
                        <Select value={actionType} onValueChange={setActionType}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione uma ação..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="warning">Advertência</SelectItem>
                            <SelectItem value="suspension">Suspensão</SelectItem>
                            <SelectItem value="ban">Banimento</SelectItem>
                            <SelectItem value="unban">Remover Banimento</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {actionType === "suspension" && (
                        <div>
                          <Label htmlFor="duration">Duração (dias)</Label>
                          <Input
                            id="duration"
                            type="number"
                            value={actionDuration}
                            onChange={(e) => setActionDuration(e.target.value)}
                            placeholder="Número de dias"
                          />
                        </div>
                      )}

                      <div>
                        <Label htmlFor="reason">Motivo</Label>
                        <Textarea
                          id="reason"
                          value={actionReason}
                          onChange={(e) => setActionReason(e.target.value)}
                          placeholder="Descreva o motivo da ação..."
                          rows={3}
                        />
                      </div>

                      <Button
                        onClick={handleUserAction}
                        disabled={!actionUserId || !actionUserName || !actionType || !actionReason.trim()}
                        className="w-full"
                      >
                        Aplicar Ação
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {userActions.map((action) => (
                  <Card key={action.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{action.userName}</p>
                          <p className="text-sm text-muted-foreground">
                            {action.action === "warning"
                              ? "Advertência"
                              : action.action === "suspension"
                                ? "Suspensão"
                                : action.action === "ban"
                                  ? "Banimento"
                                  : "Remoção de Banimento"}
                            {action.duration && ` (${action.duration} dias)`}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {format(action.performedAt, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Motivo:</p>
                          <p className="text-sm">{action.reason}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="moderation">
              <Card>
                <CardContent className="text-center py-12">
                  <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Ferramentas de Moderação</h3>
                  <p className="text-muted-foreground">Funcionalidades adicionais de moderação em desenvolvimento.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
