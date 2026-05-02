import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Clock, FileText } from "lucide-react";
import { useDocumentStatus } from "@/hooks/useDocumentStatus";

export interface DocumentCardProps {
  id: string;
  name: string;
  category: string;
  expiryDate: string;
  alertBufferDays?: number;
}

export function DocumentCard({ name, category, expiryDate, alertBufferDays = 30 }: DocumentCardProps) {
  const { daysRemaining, status } = useDocumentStatus(expiryDate, alertBufferDays);

  const statusConfig = {
    Active: {
      color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
      icon: CheckCircle2,
      label: "Safe",
    },
    Warning: {
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      icon: Clock,
      label: "Expiring Soon",
    },
    Expired: {
      color: "bg-red-500/10 text-red-500 border-red-500/20",
      icon: AlertCircle,
      label: "Expired",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-muted/60">
      <CardHeader className="flex flex-row items-start justify-between pb-2 space-y-0">
        <div className="flex flex-col gap-1">
          <Badge variant="outline" className="w-fit text-xs font-normal">
            {category}
          </Badge>
          <CardTitle className="text-xl font-semibold leading-tight line-clamp-1" title={name}>
            {name}
          </CardTitle>
        </div>
        <div className={`p-2 rounded-full ${config.color.split(' ')[0]}`}>
          <FileText className={`w-5 h-5 ${config.color.split(' ')[1]}`} />
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 pb-4">
        <div className="text-sm text-muted-foreground mt-4">
          Expires on: <span className="font-medium text-foreground">{new Date(expiryDate).toLocaleDateString()}</span>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t bg-muted/20">
        <div className={`flex items-center gap-2 text-sm font-medium ${config.color.split(' ')[1]}`}>
          <Icon className="w-4 h-4" />
          <span>
            {status === 'Expired' 
              ? `Expired ${Math.abs(daysRemaining)} days ago` 
              : `${daysRemaining} days remaining`}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
