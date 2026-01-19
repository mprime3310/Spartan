import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDigitAnalyzer } from '@/hooks/useDigitAnalyzer';
import { AnalyzerBar } from './AnalyzerBar';
import { PatternGrid } from './PatternGrid';
import { SYMBOLS } from '@/types/trading';
import { cn } from '@/lib/utils';

export function DigitAnalyzerV5() {
  const {
    isConnected,
    currentSymbol,
    currentTickCount,
    currentAnalysisType,
    currentBarrier,
    livePrice,
    stats,
    connect,
    setTickCount,
    setAnalysisType,
    setBarrier,
    changeSymbol,
  } = useDigitAnalyzer();

  useEffect(() => {
    connect();
  }, []);

  const isRiseFall = currentAnalysisType === 'risefall';
  const chartUrl = `https://charts.deriv.com/?instrument=${currentSymbol}`;

  return (
    <Card className="bg-gradient-panel border-border/50 h-full animate-fade-in flex flex-col">
      <CardHeader className="p-3 md:p-5 pb-3 md:pb-4 space-y-3 md:space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2 md:gap-4 p-1 md:p-0">
          <CardTitle className="text-xs md:text-lg flex items-center gap-2">
            <span>📈</span> Digit Analyzer
          </CardTitle>
          <div className={cn(
            "flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] md:text-sm font-medium",
            isConnected
              ? 'bg-success/10 text-success border border-success/30'
              : 'bg-muted/50 text-muted-foreground'
          )}>
            <div className={cn(
              "w-1.5 h-1.5 rounded-full",
              isConnected ? 'bg-success animate-pulse' : 'bg-muted-foreground'
            )} />
            <span>{isConnected ? 'Live' : 'Connecting...'}</span>
          </div>
        </div>

        {/* Controls - Compact Row */}
        <div className="flex flex-wrap items-center gap-1 md:gap-4">
          <div className="flex-1 min-w-[70px]">
            <Select value={currentSymbol} onValueChange={(v) => changeSymbol(v)}>
              <SelectTrigger className="h-7 md:h-9 text-[10px] md:text-sm px-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SYMBOLS.map(s => (
                  <SelectItem key={s.code} value={s.code}>{s.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[90px]">
            <Select
              value={currentAnalysisType}
              onValueChange={(v) => setAnalysisType(v as typeof currentAnalysisType)}
            >
              <SelectTrigger className="h-7 md:h-9 text-[10px] md:text-sm px-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="evenodd">Even/Odd</SelectItem>
                <SelectItem value="overunder">Over/Under</SelectItem>
                <SelectItem value="matchesdiffers">Match/Diff</SelectItem>
                <SelectItem value="risefall">Rise/Fall</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-[70px]">
            <Select
              value={String(currentTickCount)}
              onValueChange={(v) => setTickCount(parseInt(v))}
            >
              <SelectTrigger className="h-7 md:h-9 text-[10px] md:text-sm px-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="120">120</SelectItem>
                <SelectItem value="500">500</SelectItem>
                <SelectItem value="1000">1k</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {(currentAnalysisType === 'overunder' || currentAnalysisType === 'matchesdiffers') && (
            <div className="w-[50px]">
              <Select
                value={String(currentBarrier)}
                onValueChange={(v) => setBarrier(parseInt(v))}
              >
                <SelectTrigger className="h-7 md:h-9 text-[10px] md:text-sm px-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                  <SelectItem value="7">7</SelectItem>
                  <SelectItem value="8">8</SelectItem>
                  <SelectItem value="9">9</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-3 md:p-5 pt-0 space-y-4 md:space-y-6 flex-1 flex flex-col min-h-0">
        {isRiseFall ? (
          <div className="flex-1 flex flex-col space-y-3 md:space-y-4 min-h-0">
            <div className="flex items-center gap-2 text-[11px] md:text-xs text-muted-foreground flex-wrap flex-none">
              <span className="font-medium text-foreground">Deriv Chart</span>
              <span className="font-mono bg-muted/50 px-2 py-1 rounded-md border border-border/50">
                {currentSymbol}
              </span>
            </div>

            <div className="flex-1 rounded-xl border border-border/60 bg-card/70 overflow-hidden shadow-inner min-h-[250px] relative">
              <iframe
                key={chartUrl}
                title="Deriv Chart"
                src={chartUrl}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="flex-none text-[11px] md:text-xs text-muted-foreground text-center">
              Chart is shown only for Rise/Fall analysis. Switch analysis type to return to digit stats.
            </p>
          </div>
        ) : (
          <>
            {/* Live Price */}
            <div className="text-center p-1 md:p-3 bg-secondary/10 rounded-lg md:rounded-xl border border-secondary/30 mb-1">
              <p className="text-sm md:text-2xl font-bold font-mono text-secondary">{livePrice}</p>
            </div>

            {/* Bar Charts - Maximized Height */}
            <div className="flex justify-center gap-4 md:gap-16 items-end h-[200px] md:h-auto -mt-2">
              <AnalyzerBar
                value={stats.leftValue}
                label={stats.leftLabel}
                type="positive"
                maxHeight={180} // Increased height as requested
                width="90px"     // Slightly wider
              />
              <AnalyzerBar
                value={stats.rightValue}
                label={stats.rightLabel}
                type="negative"
                maxHeight={180} // Increased height as requested
                width="90px"     // Slightly wider
              />
            </div>

            {/* Pattern Grid - Compressed */}
            <div className="space-y-1 md:space-y-3 -mt-2">
              <h3 className="text-[10px] md:text-sm font-semibold text-center text-muted-foreground opacity-80">
                Last {currentTickCount} Pattern
              </h3>
              <div className="flex justify-center overflow-x-auto pb-1">
                <PatternGrid pattern={stats.pattern} columns={15} />
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-3 md:gap-4 flex-wrap text-[10px] md:text-xs border-t border-border/30 pt-3 md:pt-4">
              <div className="flex items-center gap-1 md:gap-2">
                <div className="w-4 h-4 md:w-5 md:h-5 rounded-md bg-primary/90" />
                <span className="text-muted-foreground">{stats.leftLabel}</span>
              </div>
              <div className="flex items-center gap-1 md:gap-2">
                <div className="w-4 h-4 md:w-5 md:h-5 rounded-md bg-destructive/90" />
                <span className="text-muted-foreground">{stats.rightLabel}</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
