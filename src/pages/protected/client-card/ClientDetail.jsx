import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import MetricLineChart from "../../../components/charts/MetricLineChart";

const MOCK_MERCHANTS = {
  "demo-merchant": {
    mode: "tampons",
    stampThreshold: 8,
    initialStamps: 6,
  },
  "points-merchant": {
    mode: "points",
    pointsPerEuro: 2,
    initialPoints: 120,
  },
};

const MOCK_REWARDS_BY_MERCHANT = {
  "demo-merchant": [
    {
      id: "rw-001",
      label: "5€ de bon d'achat",
      obtainedAt: "2026-07-12",
      expiresAt: "2026-12-31",
      consumed: false,
    },
    {
      id: "rw-002",
      label: "Boisson offerte",
      obtainedAt: "2026-07-18",
      expiresAt: "2026-08-15",
      consumed: false,
    },
  ],
  "points-merchant": [],
};

const MOCK_CLIENT_STATS = {
  default: {
    email: "client@exemple.fr",
    weeklyPassages: [
      { label: "S1", value: 3 },
      { label: "S2", value: 5 },
      { label: "S3", value: 4 },
      { label: "S4", value: 7 },
      { label: "S5", value: 6 },
      { label: "S6", value: 8 },
    ],
    monthlyRewards: [
      { label: "Jan", value: 1 },
      { label: "Fév", value: 2 },
      { label: "Mar", value: 1 },
      { label: "Avr", value: 3 },
      { label: "Mai", value: 2 },
      { label: "Juin", value: 4 },
    ],
    monthlyPoints: [
      { label: "Jan", value: 30 },
      { label: "Fév", value: 45 },
      { label: "Mar", value: 20 },
      { label: "Avr", value: 60 },
      { label: "Mai", value: 50 },
      { label: "Juin", value: 75 },
    ],
  },
};

function getMockMerchantConfig(merchantId) {
  const predefined = MOCK_MERCHANTS[merchantId];

  if (predefined) {
    return predefined;
  }

  if (merchantId?.toLowerCase().includes("points")) {
    return {
      mode: "points",
      pointsPerEuro: 1,
      initialPoints: 0,
    };
  }

  return {
    mode: "tampons",
    stampThreshold: 10,
    initialStamps: 0,
  };
}

function formatDate(dateString) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Date inconnue";
  }

  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function isRewardValid(reward) {
  if (reward.consumed) {
    return false;
  }

  const expiryDate = new Date(reward.expiresAt);

  if (Number.isNaN(expiryDate.getTime())) {
    return false;
  }

  return expiryDate >= new Date();
}

function getMockClientStats() {
  return MOCK_CLIENT_STATS.default;
}

const RewardsSection = memo(function RewardsSection({
  validRewards,
  onAddReward,
  onOpenReward,
}) {
  return (
    <section className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_20px_60px_rgba(2,6,23,0.3)] backdrop-blur-sm sm:p-5">
      <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-lg font-semibold text-slate-50">Récompenses disponibles</h2>
        <button
          type="button"
          onClick={onAddReward}
          className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] sm:w-auto"
        >
          + Ajouter une récompense
        </button>
      </div>

      {validRewards.length === 0 ? (
        <p className="text-sm text-slate-300">Pas de récompense valide</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {validRewards.map((reward) => (
            <button
              key={reward.id}
              type="button"
              onClick={() => onOpenReward(reward.id)}
              className="rounded-[22px] border border-white/10 bg-slate-950/70 p-4 text-left transition hover:border-white/15 hover:bg-white/[0.06]"
            >
              <p className="text-sm font-semibold text-slate-100">{reward.label}</p>
              <p className="mt-1 text-xs text-slate-400">
                Obtenue le : {formatDate(reward.obtainedAt)}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Expire le {formatDate(reward.expiresAt)}
              </p>
            </button>
          ))}
        </div>
      )}
    </section>
  );
});

const ClientStatsSection = memo(function ClientStatsSection({
  totalPassages,
  totalSecondaryMetric,
  secondaryMetricLabel,
  chartMode,
  onToggleChartMode,
  activeSeries,
  chartValueLabel,
  chartLineColor,
  chartAreaEndColor,
  clientEmail,
  onResendCard,
}) {
  return (
    <section className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_20px_60px_rgba(2,6,23,0.3)] backdrop-blur-sm sm:p-5">
      <div className="pointer-events-none absolute left-4 top-4 h-20 w-20 rounded-full bg-cyan-400/7 blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 right-8 h-24 w-24 rounded-full bg-violet-500/8 blur-2xl" />
      <h2 className="text-lg font-semibold text-slate-50">Statistiques du client</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-slate-950/70 px-4 py-3">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Nombre total de passages
          </p>
          <p className="mt-1 text-lg font-semibold text-slate-100">{totalPassages}</p>
        </div>
        <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-slate-950/70 px-4 py-3">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            {secondaryMetricLabel}
          </p>
          <p className="mt-1 text-lg font-semibold text-slate-100">
            {totalSecondaryMetric}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 lg:flex-row">
        <button
          type="button"
          onClick={onToggleChartMode}
          className="inline-flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] lg:h-fit lg:w-auto"
        >
          {chartMode === "weekly"
            ? "Voir Récompenses/Points par mois"
            : "Voir Passages par semaine"}
        </button>

        <div className="relative flex-1 rounded-[24px] border border-white/10 bg-slate-950/70 p-3 sm:p-4">
          <MetricLineChart
            data={activeSeries}
            valueLabel={chartValueLabel}
            lineColor={chartLineColor}
            areaStartColor={chartLineColor}
            areaEndColor={chartAreaEndColor}
          />
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-400">
        Touchez ou survolez un point pour afficher sa valeur directement sur la courbe.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[22px] border border-white/10 bg-slate-950/70 px-4 py-3">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Total passages (rappel)
          </p>
          <p className="mt-1 text-lg font-semibold text-slate-100">{totalPassages}</p>
        </div>
        <div className="rounded-[22px] border border-white/10 bg-slate-950/70 px-4 py-3">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            {secondaryMetricLabel}
          </p>
          <p className="mt-1 text-lg font-semibold text-slate-100">
            {totalSecondaryMetric}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-[24px] border border-white/10 bg-slate-950/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">E-mail client</p>
          <p className="mt-1 text-sm font-medium text-slate-100">{clientEmail}</p>
        </div>
        <button
          type="button"
          onClick={onResendCard}
          className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08] sm:w-auto"
        >
          Renvoyer la carte
        </button>
      </div>
    </section>
  );
});

function ClientDetail() {
  const { merchant_id: merchantId, card_id: cardId } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [mode, setMode] = useState("tampons");
  const [stampBalance, setStampBalance] = useState(0);
  const [stampThreshold, setStampThreshold] = useState(10);
  const [pointsBalance, setPointsBalance] = useState(0);
  const [pointsPerEuro, setPointsPerEuro] = useState(1);
  const [spendInput, setSpendInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [rewards, setRewards] = useState([]);
  const [selectedRewardId, setSelectedRewardId] = useState(null);
  const [isAddRewardModalOpen, setIsAddRewardModalOpen] = useState(false);
  const [newRewardLabel, setNewRewardLabel] = useState("");
  const [chartMode, setChartMode] = useState("weekly");
  const [clientEmail, setClientEmail] = useState("");
  const [weeklyPassages, setWeeklyPassages] = useState([]);
  const [monthlyRewards, setMonthlyRewards] = useState([]);
  const [monthlyPoints, setMonthlyPoints] = useState([]);

  useEffect(() => {
    const config = getMockMerchantConfig(merchantId);
    setIsLoading(true);

    const timeoutId = window.setTimeout(() => {
      setMode(config.mode);
      setFeedback("");

      if (config.mode === "tampons") {
        setStampBalance(config.initialStamps);
        setStampThreshold(config.stampThreshold);
      } else {
        setPointsBalance(config.initialPoints);
        setPointsPerEuro(config.pointsPerEuro);
      }

      setRewards(MOCK_REWARDS_BY_MERCHANT[merchantId] ?? []);
      const stats = getMockClientStats(merchantId, cardId);
      setClientEmail(stats.email);
      setWeeklyPassages(stats.weeklyPassages);
      setMonthlyRewards(stats.monthlyRewards);
      setMonthlyPoints(stats.monthlyPoints);
      setChartMode("weekly");
      setSelectedRewardId(null);
      setIsAddRewardModalOpen(false);
      setNewRewardLabel("");
      setIsLoading(false);
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [merchantId, cardId]);

  const canRedeemDirectReward = stampBalance >= stampThreshold;

  const previewPoints = useMemo(() => {
    const amount = Number(spendInput);

    if (!Number.isFinite(amount) || amount <= 0) {
      return 0;
    }

    return Math.floor(amount * pointsPerEuro);
  }, [spendInput, pointsPerEuro]);
  const validRewards = useMemo(
    () => rewards.filter((reward) => isRewardValid(reward)),
    [rewards],
  );
  const selectedReward = useMemo(
    () => rewards.find((reward) => reward.id === selectedRewardId) ?? null,
    [rewards, selectedRewardId],
  );
  const monthlySecondarySeries = useMemo(
    () => (mode === "points" ? monthlyPoints : monthlyRewards),
    [mode, monthlyPoints, monthlyRewards],
  );
  const activeSeries = useMemo(
    () => (chartMode === "weekly" ? weeklyPassages : monthlySecondarySeries),
    [chartMode, weeklyPassages, monthlySecondarySeries],
  );
  const totalPassages = useMemo(
    () => weeklyPassages.reduce((sum, point) => sum + point.value, 0),
    [weeklyPassages],
  );
  const totalSecondaryMetric = useMemo(
    () => monthlySecondarySeries.reduce((sum, point) => sum + point.value, 0),
    [monthlySecondarySeries],
  );
  const secondaryMetricLabel =
    mode === "points" ? "Points attribués (total)" : "Récompenses obtenues (total)";
  const chartValueLabel = useCallback(
    (value) =>
      chartMode === "weekly"
        ? `${value} passage(s)`
        : `${value} ${mode === "points" ? "points" : "récompense(s)"}`,
    [chartMode, mode],
  );
  const chartLineColor = chartMode === "weekly" ? "#67e8f9" : "#a78bfa";
  const chartAreaEndColor = chartMode === "weekly" ? "#3b82f6" : "#ec4899";

  const addStamp = useCallback(() => {
    setStampBalance((current) => current + 1);
    setFeedback("Tampon ajouté.");
  }, []);

  const removeStamp = useCallback(() => {
    setStampBalance((current) => Math.max(0, current - 1));
    setFeedback("Tampon retiré.");
  }, []);

  const redeemDirectReward = useCallback(() => {
    setStampBalance(0);
    setFeedback("Récompense utilisée en caisse. Solde réinitialisé.");
  }, []);

  const validateSpend = useCallback(() => {
    const amount = Number(spendInput);

    if (!Number.isFinite(amount) || amount <= 0) {
      setFeedback("Saisissez une dépense valide.");
      return;
    }

    const earnedPoints = Math.floor(amount * pointsPerEuro);
    setPointsBalance((current) => current + earnedPoints);
    setSpendInput("");
    setFeedback(`${earnedPoints} point(s) ajoutés.`);
  }, [pointsPerEuro, spendInput]);
  const openRewardModal = useCallback((rewardId) => {
    setSelectedRewardId(rewardId);
  }, []);

  const closeRewardModal = useCallback(() => {
    setSelectedRewardId(null);
  }, []);

  const consumeReward = useCallback(() => {
    if (!selectedReward) {
      return;
    }

    const consumedAt = new Date().toLocaleDateString("fr-FR");
    setRewards((currentRewards) =>
      currentRewards.map((reward) =>
        reward.id === selectedReward.id
          ? {
              ...reward,
              consumed: true,
              consumedAt,
            }
          : reward,
      ),
    );
    setFeedback("Récompense consommée.");
    closeRewardModal();
  }, [closeRewardModal, selectedReward]);

  const openAddRewardModal = useCallback(() => {
    setNewRewardLabel("");
    setIsAddRewardModalOpen(true);
  }, []);

  const closeAddRewardModal = useCallback(() => {
    setIsAddRewardModalOpen(false);
    setNewRewardLabel("");
  }, []);

  const addReward = useCallback(() => {
    const label = newRewardLabel.trim();

    if (!label) {
      setFeedback("Saisissez un libellé de récompense.");
      return;
    }

    const rewardId = `rw-${Date.now()}`;
    const now = new Date();
    const expiryDate = new Date(now);
    expiryDate.setDate(now.getDate() + 30);

    setRewards((currentRewards) => [
      ...currentRewards,
      {
        id: rewardId,
        label,
        obtainedAt: now.toISOString().slice(0, 10),
        expiresAt: expiryDate.toISOString().slice(0, 10),
        consumed: false,
      },
    ]);
    setFeedback("Récompense ajoutée.");
    closeAddRewardModal();
  }, [closeAddRewardModal, newRewardLabel]);

  const resendCard = useCallback(() => {
    setFeedback(`Carte renvoyée à ${clientEmail}.`);
  }, [clientEmail]);
  const toggleChartMode = useCallback(() => {
    setChartMode((current) => (current === "weekly" ? "monthly" : "weekly"));
  }, []);

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-sm sm:p-6">
        <p className="text-sm text-slate-300">Chargement du client...</p>
      </section>
    );
  }

  return (
    <section className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-sm sm:p-6">
      <div className="pointer-events-none absolute left-6 top-6 h-20 w-20 rounded-full bg-cyan-400/7 blur-2xl" />
      <div className="pointer-events-none absolute bottom-6 right-8 h-20 w-20 rounded-full bg-violet-500/8 blur-2xl" />

      <div className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Fiche client
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Merchant: <span className="font-medium">{merchantId}</span> · Carte:{" "}
          <span className="font-medium">{cardId}</span>
        </p>
      </div>

      {mode === "tampons" ? (
        <div className="relative rounded-[24px] border border-white/10 bg-slate-950/70 p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Mode tampons
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-100">
            Solde en direct : {stampBalance} / {stampThreshold}
          </p>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={addStamp}
              className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08] sm:w-auto"
            >
              +1
            </button>
            <button
              type="button"
              onClick={removeStamp}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] sm:w-auto"
            >
              -1
            </button>
          </div>

          <button
            type="button"
            onClick={redeemDirectReward}
            disabled={!canRedeemDirectReward}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Utiliser la récompense en caisse
          </button>
        </div>
      ) : (
        <div className="relative rounded-[24px] border border-white/10 bg-slate-950/70 p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Mode points
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-100">
            Solde actuel : {pointsBalance} points
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Règle active : 1€ = {pointsPerEuro} point(s)
          </p>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="number"
              min="0"
              step="0.01"
              value={spendInput}
              onChange={(event) => setSpendInput(event.target.value)}
              placeholder="Dépense (€)"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40"
            />
            <button
              type="button"
              onClick={validateSpend}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08] sm:w-auto"
            >
              Valider
            </button>
          </div>

          <p className="mt-3 text-sm text-slate-300">
            Calcul automatique : +{previewPoints} point(s)
          </p>
        </div>
      )}

      {feedback ? <p className="mt-4 text-sm text-slate-300">{feedback}</p> : null}

      <RewardsSection
        validRewards={validRewards}
        onAddReward={openAddRewardModal}
        onOpenReward={openRewardModal}
      />

      {selectedReward ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Fermer la modale"
            onClick={closeRewardModal}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/85 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:p-6">
            <h3 className="text-lg font-semibold text-slate-50">
              {selectedReward.label}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Obtenue le : {formatDate(selectedReward.obtainedAt)}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Expire le {formatDate(selectedReward.expiresAt)}
            </p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={consumeReward}
                className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/[0.08] sm:w-auto"
              >
                Consommer
              </button>
              <button
                type="button"
                onClick={closeRewardModal}
                className="w-full rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] sm:w-auto"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isAddRewardModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Fermer la modale d'ajout"
            onClick={closeAddRewardModal}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/85 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:p-6">
            <h3 className="text-lg font-semibold text-slate-50">
              Ajouter une récompense
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Saisissez le nom personnalisé de la récompense à attribuer.
            </p>

            <div className="mt-4 space-y-2">
              <label
                htmlFor="reward-label"
                className="text-sm font-medium text-slate-200"
              >
                Libellé de la récompense
              </label>
              <input
                id="reward-label"
                type="text"
                value={newRewardLabel}
                onChange={(event) => setNewRewardLabel(event.target.value)}
                placeholder="Ex: Dessert offert"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40"
              />
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={addReward}
                className="w-full rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-100 sm:w-auto"
              >
                Valider
              </button>
              <button
                type="button"
                onClick={closeAddRewardModal}
                className="w-full rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] sm:w-auto"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ClientStatsSection
        totalPassages={totalPassages}
        totalSecondaryMetric={totalSecondaryMetric}
        secondaryMetricLabel={secondaryMetricLabel}
        chartMode={chartMode}
        onToggleChartMode={toggleChartMode}
        activeSeries={activeSeries}
        chartValueLabel={chartValueLabel}
        chartLineColor={chartLineColor}
        chartAreaEndColor={chartAreaEndColor}
        clientEmail={clientEmail}
        onResendCard={resendCard}
      />
    </section>
  );
}

export default ClientDetail;
